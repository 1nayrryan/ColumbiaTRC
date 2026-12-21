# ColumbiaTRC

A locally runnable demo archive for records from Truth and Reconciliation Commissions.

## Technology stack in use

- **HTML, CSS, and browser JavaScript:** accessible archive UI, responsive styling, search, filters, and CSV export.
- **Node.js and Express:** web server, JSON API, record operations, and document uploads.
- **PostgreSQL:** persistent record storage when running with Docker Compose and PostgreSQL.
- **Azure Blob Storage:** optional private document storage, enabled with Azure credentials.
- **Auth0:** optional sign-in; when configured, record changes require an authenticated session.
- **Docker:** packages the app for local use and for deployment to Azure Container Apps or Render.

Without a database URL, the app runs with temporary in-memory demo records instead of PostgreSQL.

## Run the full local stack

Install Docker Desktop, then from the repository root run:

```bash
docker compose up --build
```

Open http://localhost:3000 for the archive map, http://localhost:3000/search for database search, and http://localhost:3000/about for project information. Use http://localhost:3000/admin to add, edit, or delete archive records. Docker Compose starts PostgreSQL and the Express app; the database volume keeps changes when the containers restart. To stop the stack, press `Ctrl+C`, then run `docker compose down` if you want to stop/remove the containers. The named database volume is retained.

The search page finds archive records by text, country, record type, severity, and year, and can download filtered results as CSV. The map visualizes the records currently in the archive by country. When Auth0 is configured, sign in at `/admin` before making changes; without Auth0, the local demo permits record changes.

To erase the local demo database and its records, run `docker compose down --volumes`.

## Run only the app (temporary demo storage)

Requires Node.js 20 or newer:

```bash
cd App
npm install
npm start
```

Open http://localhost:3000 for the archive map, http://localhost:3000/search for record search, http://localhost:3000/about for project information, and http://localhost:3000/admin for record management. Records are stored in memory for this mode and reset when the server restarts.

## Configure optional services

Copy `App/.env.example` to `App/.env` when running the app directly, then fill in the credentials for services you want to enable. Do not commit `.env` files.

- **Azure Blob Storage:** set `AZURE_STORAGE_CONNECTION_STRING` and, optionally, `AZURE_STORAGE_CONTAINER_NAME`. Then use the document upload control at `/admin`. Uploads accept PDFs, text files, PNGs, and JPEGs up to 10 MB.
- **Auth0:** create an Auth0 application and set `AUTH0_SECRET`, `AUTH0_BASE_URL`, `AUTH0_CLIENT_ID`, `AUTH0_CLIENT_SECRET`, and `AUTH0_ISSUER_BASE_URL`. Add `http://localhost:3000/callback` to the Auth0 Allowed Callback URLs and `http://localhost:3000` to Allowed Logout URLs. The app enables sign-in and requires it for record changes when all values are set.
- **PostgreSQL outside Docker Compose:** set `DATABASE_URL` to a reachable PostgreSQL connection string. The app creates its demo table, adds the sample records only when the table is empty, and adds a severity column to existing tables (existing records default to `Unspecified`).

For Docker Compose, optional Azure and Auth0 values can be supplied through environment variables in the repository-root `.env` file. Never add real cloud credentials to source control.

## Deploying

This project uses Azure Container Apps for its deployment path. The root `Dockerfile` builds the same Node/Express app used locally and exposes port `3000`.

1. Create an Azure resource group and a managed PostgreSQL server/database. Make sure the database allows network connections from the Container Apps environment; use the database provider's secure connection string for `DATABASE_URL`.
2. From the repository root, sign in with Azure CLI, install/upgrade the Container Apps extension, then build and deploy the app from its Dockerfile:

   ```bash
   az login
   az extension add --name containerapp --upgrade
   az group create --name columbiatrc-rg --location eastus
   az containerapp up \
     --name columbiatrc \
     --resource-group columbiatrc-rg \
     --location eastus \
     --source . \
     --ingress external \
     --target-port 3000
   ```

   Replace the example resource group and region as needed. `az containerapp up` builds the image from the root `Dockerfile`; the app's public HTTPS URL is shown in the deployment output or in the Container App's Overview page.
3. In the Container App's **Secrets** settings, add secret values for `DATABASE_URL`, `AUTH0_SECRET`, `AUTH0_CLIENT_SECRET`, and `AZURE_STORAGE_CONNECTION_STRING` when using those services. In the app's environment-variable settings, reference the sensitive values from secrets and set `PORT=3000`. Do not put secret values in source control or share them in chat.
4. To enable Auth0, set `AUTH0_BASE_URL` to the deployed HTTPS origin (without a trailing slash), and set `AUTH0_CLIENT_ID` and `AUTH0_ISSUER_BASE_URL` in the app environment. In the Auth0 application, add `<deployed-https-origin>/callback` to **Allowed Callback URLs** and `<deployed-https-origin>` to **Allowed Logout URLs**. Keep the local URLs from the Auth0 section above as well if you still run the app locally.
5. To enable document uploads, create a private Azure Blob container and set `AZURE_STORAGE_CONTAINER_NAME` to its name. The app creates the configured container if it does not exist, without enabling public access.
6. Save the settings and restart or create a new revision of the Container App. Open the deployed URL and check the service status cards. Without a configured `DATABASE_URL`, the app uses temporary in-memory demo records; without Azure credentials, uploads report that storage is not configured.

Azure accounts, cloud resources, database provisioning/network access, and credentials are not included in this repository and must be configured by the project owner. Treat all connection strings and Auth0 secrets as secrets; use Container Apps secret references for sensitive environment variables.

## Health and API endpoints

- `GET /status` — server status and active database mode
- `GET /api/technology-status` — PostgreSQL, Azure Blob, and Auth0 configuration status
- `GET /api/records` — list archive records
- `POST /api/records` — add a record
- `PUT /api/records/:id` — update a record
- `DELETE /api/records/:id` — delete a record
- `POST /api/documents` — upload a document to Azure Blob Storage

Run the app's syntax check with `cd App && npm test`.
