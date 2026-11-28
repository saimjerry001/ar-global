import "./globals.css";
import SupportWidget from "../components/SupportWidget";

export const metadata = {
  title: "AR Global — Your money, made simple",
  description:
    "AR Global gives you a secure online account to manage, send and receive money, with friendly support always one click away.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div className="blocks">{children}</div>
        <SupportWidget />
      </body>
    </html>
  );
}
