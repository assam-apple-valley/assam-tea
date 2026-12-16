import type { Metadata } from "next";
import "./styles.css";

export const metadata: Metadata = {
  title: {
    default: "Assam Apple Valley Tea",
    template: "%s | Assam Apple Valley Tea",
  },
  description:
    "Discover Assam Apple Valley tea, from the tea gardens of Assam to your cup.",
  icons: { icon: "/figma/Logo2.png" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="site">{children}</div>
      </body>
    </html>
  );
}
