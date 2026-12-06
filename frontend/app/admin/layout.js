import AuthProvider from "../providers";

export default function AdminLayout({ children }) {
  return <AuthProvider>{children}</AuthProvider>;
}
