import "./globals.css";

export const metadata = {
  title: "Sai Concept",
  description: "A Wholesome Distribution",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}