// src/hr-app/app/layout.js
import '../styles/globals.css';

export const metadata = {
  title: 'Multilingual App',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
