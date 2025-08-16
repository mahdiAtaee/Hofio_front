import Providers from "./Providers";

export const metadata = {
  title: "Hofio",
  icons: {
    icon: "/icon.png",        // یا /icon.png
    shortcut: "/icon.png",
    apple: "/icon.png", // برای iOS
  },
};

export default function RootLayout({ children }) {

  return (
    <html lang="en" dir="ltr">
      <body>
          <Providers>
            {children}
          </Providers>
      </body>
    </html>
  );
}
