import "./globals.css";


export const metadata = {
  title: "SpotPfp",
  description: "Generated Pfps for your favorite Spotify songs",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
