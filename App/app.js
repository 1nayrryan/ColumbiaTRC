require('dotenv').config();

const express = require('express');
const multer = require('multer');
const path = require('path');
const { Pool } = require('pg');
const { BlobServiceClient } = require('@azure/storage-blob');
const { auth } = require('express-openid-connect');

const app = express();
const PORT = process.env.PORT || 3000;
const databaseUrl = process.env.DATABASE_URL;
const blobConnectionString = process.env.AZURE_STORAGE_CONNECTION_STRING;
const blobContainerName = process.env.AZURE_STORAGE_CONTAINER_NAME || 'trc-documents';
const auth0Configured = Boolean(
  process.env.AUTH0_SECRET &&
  process.env.AUTH0_BASE_URL &&
  process.env.AUTH0_CLIENT_ID &&
  process.env.AUTH0_CLIENT_SECRET &&
  process.env.AUTH0_ISSUER_BASE_URL
);
const severityLevels = ['High', 'Medium', 'Low', 'Unspecified'];

const seedRecords = [
  { title: 'South African Truth Commission Report', country: 'South Africa', category: 'Report', year: 1998, severity: 'Unspecified' },
  { title: 'Guatemala Memory of Silence', country: 'Guatemala', category: 'Report', year: 1999, severity: 'Unspecified' },
  { title: 'Peruvian Oral Testimony Collection', country: 'Peru', category: 'Testimony', year: 2003, severity: 'Unspecified' },
  { title: 'Liberia Reparations Policy', country: 'Liberia', category: 'Reparations', year: 2009, severity: 'Unspecified' },
  { title: 'Canadian Residential Schools Findings', country: 'Canada', category: 'Report', year: 2015, severity: 'Unspecified' },
  { title: 'Chile National Truth Policy', country: 'Chile', category: 'Policy', year: 1991, severity: 'Unspecified' },
  { title: 'Demo: Community testimony archive', country: 'Nepal', category: 'Testimony', year: 2008, severity: 'Unspecified' },
  { title: 'Demo: Public findings collection', country: 'Timor-Leste', category: 'Report', year: 2005, severity: 'Unspecified' },
  { title: 'Demo: Reparations policy review', country: 'Bosnia and Herzegovina', category: 'Reparations', year: 2012, severity: 'Unspecified' }
];

const pool = databaseUrl ? new Pool({ connectionString: databaseUrl }) : null;
function requireAuthentication(req, res, next) {
  if (!auth0Configured || req.oidc?.isAuthenticated()) return next();
  return res.status(401).json({ error: 'Sign in with Auth0 before changing records.' });
}
let memoryRecords = seedRecords.map((record, index) => ({ id: index + 1, ...record }));
let nextMemoryId = memoryRecords.length + 1;

if (auth0Configured) {
  app.use(auth({
    authRequired: false,
    auth0Logout: true,
    secret: process.env.AUTH0_SECRET,
    baseURL: process.env.AUTH0_BASE_URL,
    clientID: process.env.AUTH0_CLIENT_ID,
    clientSecret: process.env.AUTH0_CLIENT_SECRET,
    issuerBaseURL: process.env.AUTH0_ISSUER_BASE_URL
  }));
}

app.use(express.json());
app.use(express.static(path.join(__dirname, 'css')));
app.use('/map-data', express.static(path.join(__dirname, 'data')));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, callback) => {
    const allowedTypes = ['application/pdf', 'text/plain', 'image/jpeg', 'image/png'];
    callback(null, allowedTypes.includes(file.mimetype));
  }
});

async function initializeDatabase() {
  if (!pool) return;

  await pool.query(`
    CREATE TABLE IF NOT EXISTS trc_records (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL,
      country TEXT NOT NULL,
      category TEXT NOT NULL,
      year INTEGER NOT NULL CHECK (year BETWEEN 1900 AND 2100),
      severity TEXT NOT NULL DEFAULT 'Unspecified'
        CHECK (severity IN ('High', 'Medium', 'Low', 'Unspecified'))
    )
  `);
  await pool.query(`
    ALTER TABLE trc_records
    ADD COLUMN IF NOT EXISTS severity TEXT NOT NULL DEFAULT 'Unspecified'
      CHECK (severity IN ('High', 'Medium', 'Low', 'Unspecified'))
  `);

  const { rows } = await pool.query('SELECT COUNT(*)::int AS count FROM trc_records');
  if (rows[0].count === 0) {
    for (const record of seedRecords) {
      await pool.query(
        'INSERT INTO trc_records (title, country, category, year, severity) VALUES ($1, $2, $3, $4, $5)',
        [record.title, record.country, record.category, record.year, record.severity]
      );
    }
  }
}

async function getRecords() {
  if (!pool) return memoryRecords;
  const { rows } = await pool.query(
    'SELECT id, title, country, category, year, severity FROM trc_records ORDER BY id'
  );
  return rows;
}

async function addRecord(record) {
  if (!pool) {
    const savedRecord = { id: nextMemoryId++, ...record };
    memoryRecords.push(savedRecord);
    return savedRecord;
  }

  const { rows } = await pool.query(
    `INSERT INTO trc_records (title, country, category, year, severity)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, title, country, category, year, severity`,
    [record.title, record.country, record.category, record.year, record.severity]
  );
  return rows[0];
}

async function updateRecord(id, record) {
  if (!pool) {
    const index = memoryRecords.findIndex(item => item.id === id);
    if (index === -1) return null;
    memoryRecords[index] = { ...memoryRecords[index], ...record };
    return memoryRecords[index];
  }

  const { rows } = await pool.query(
    `UPDATE trc_records
     SET title = $1, country = $2, category = $3, year = $4, severity = $5
     WHERE id = $6
     RETURNING id, title, country, category, year, severity`,
    [record.title, record.country, record.category, record.year, record.severity, id]
  );
  return rows[0] || null;
}

async function removeRecord(id) {
  if (!pool) {
    const recordExists = memoryRecords.some(record => record.id === id);
    memoryRecords = memoryRecords.filter(record => record.id !== id);
    return recordExists;
  }

  const { rowCount } = await pool.query('DELETE FROM trc_records WHERE id = $1', [id]);
  return rowCount > 0;
}

function isValidRecord(record) {
  if (!record || typeof record !== 'object') return false;
  const validCategories = ['Testimony', 'Report', 'Policy', 'Reparations'];
  const validSeverity = record.severity === undefined || severityLevels.includes(record.severity);
  return Boolean(
    typeof record.title === 'string' && record.title.trim() &&
    typeof record.country === 'string' && record.country.trim() &&
    validCategories.includes(record.category) &&
    validSeverity &&
    Number.isInteger(Number(record.year)) &&
    Number(record.year) >= 1900 && Number(record.year) <= 2100
  );
}

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'html', 'prototype.html'));
});

app.get('/search', (req, res) => {
  res.sendFile(path.join(__dirname, 'html', 'search.html'));
});

app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, 'html', 'about.html'));
});

app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'html', 'main.html'));
});

app.get('/status', (req, res) => {
  res.json({
    status: 'Running',
    timestamp: new Date().toISOString(),
    database: pool ? 'PostgreSQL' : 'in-memory demo'
  });
});

app.get('/api/technology-status', (req, res) => {
  res.json({
    database: pool ? 'PostgreSQL connected' : 'In-memory demo (set DATABASE_URL for PostgreSQL)',
    azureBlob: blobConnectionString
      ? 'Configured (upload will connect to Azure Blob Storage)'
      : 'Not configured (requires Azure storage credentials)',
    auth0: auth0Configured
      ? 'Configured (admin writes require sign-in)'
      : 'Not configured (demo admin is open locally)'
  });
});

app.get('/api/auth/status', (req, res) => {
  const signedIn = Boolean(req.oidc?.isAuthenticated());
  res.json({
    configured: auth0Configured,
    signedIn,
    name: signedIn ? req.oidc.user.name || req.oidc.user.email : null
  });
});

app.get('/api/records', async (req, res, next) => {
  try {
    res.json(await getRecords());
  } catch (error) {
    next(error);
  }
});

app.post('/api/records', requireAuthentication, async (req, res, next) => {
  if (!isValidRecord(req.body)) {
    return res.status(400).json({ error: 'Enter a title, country, valid category, and year from 1900 to 2100.' });
  }

  try {
    const record = await addRecord({
      title: req.body.title.trim(),
      country: req.body.country.trim(),
      category: req.body.category,
      year: Number(req.body.year),
      severity: req.body.severity || 'Unspecified'
    });
    res.status(201).json(record);
  } catch (error) {
    next(error);
  }
});

app.put('/api/records/:id', requireAuthentication, async (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ error: 'Record ID must be a positive number.' });
  }
  if (!isValidRecord(req.body)) {
    return res.status(400).json({ error: 'Enter a title, country, valid category, and year from 1900 to 2100.' });
  }

  try {
    const record = await updateRecord(id, {
      title: req.body.title.trim(),
      country: req.body.country.trim(),
      category: req.body.category,
      year: Number(req.body.year),
      severity: req.body.severity || 'Unspecified'
    });
    if (!record) return res.status(404).json({ error: 'Record not found.' });
    res.json(record);
  } catch (error) {
    next(error);
  }
});

app.delete('/api/records/:id', requireAuthentication, async (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ error: 'Record ID must be a positive number.' });
  }

  try {
    if (!await removeRecord(id)) {
      return res.status(404).json({ error: 'Record not found.' });
    }
    res.status(204).end();
  } catch (error) {
    next(error);
  }
});

app.post(
  '/api/documents',
  requireAuthentication,
  (req, res, next) => {
    if (!blobConnectionString) {
      return res.status(503).json({ error: 'Azure Blob Storage is not configured. Set AZURE_STORAGE_CONNECTION_STRING.' });
    }
    next();
  },
  upload.single('document'),
  async (req, res, next) => {
    if (!req.file) {
      return res.status(400).json({ error: 'Choose a PDF, text, PNG, or JPEG file (maximum 10 MB).' });
    }

    try {
      const blobService = BlobServiceClient.fromConnectionString(blobConnectionString);
      const container = blobService.getContainerClient(blobContainerName);
      await container.createIfNotExists();

      const safeName = path.basename(req.file.originalname).replace(/[^\w.-]/g, '_');
      const blobName = `${Date.now()}-${safeName}`;
      const blob = container.getBlockBlobClient(blobName);
      await blob.uploadData(req.file.buffer, {
        blobHTTPHeaders: { blobContentType: req.file.mimetype }
      });

      res.status(201).json({ name: safeName, message: 'Document uploaded to Azure Blob Storage.' });
    } catch (error) {
      next(error);
    }
  }
);

app.use((error, req, res, next) => {
  console.error(error);
  if (res.headersSent) return next(error);
  res.status(error.status || 500).json({
    error: error.status ? error.message : 'The server could not complete that request. Check the server log.'
  });
});

async function startServer() {
  await initializeDatabase();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT} (${pool ? 'PostgreSQL' : 'in-memory demo'} storage)`);
  });
}

startServer().catch(error => {
  console.error('Unable to start the server:', error.message);
  process.exitCode = 1;
});
