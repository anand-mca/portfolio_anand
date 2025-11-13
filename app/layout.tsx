import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anand Vijayan - Full Stack Developer Portfolio",
  description: "MCA Graduate | Full Stack Developer | Python Enthusiast - Portfolio showcasing projects, skills, and experience in web development, Python programming, and blockchain technology.",
  keywords: ["Anand Vijayan", "Full Stack Developer", "Python Developer", "Web Developer", "MCA Graduate", "React", "Django", "Portfolio"],
  authors: [{ name: "Anand Vijayan" }],
  openGraph: {
    title: "Anand Vijayan - Full Stack Developer Portfolio",
    description: "Explore my portfolio featuring web development projects, Python applications, and blockchain solutions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  );
}
