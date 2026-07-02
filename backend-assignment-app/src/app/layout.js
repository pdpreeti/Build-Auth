import "./globals.css";

export const metadata = {
  title: "Backend Assignment App",
  description: "JWT auth, role access, and protected CRUD API demo",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
