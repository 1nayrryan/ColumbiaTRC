import "./globals.css";

export const metadata = {
  title: "TRC Archive | Global Records",
  description: "Explore historical records from truth and reconciliation commissions around the world.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
