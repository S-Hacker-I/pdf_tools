import "./globals.css";

export const metadata = {
  title: "PDF Tools - Edit, Convert, and Manage Your PDFs for Free",
  description: "A free online PDF tool to merge, split, compress, and convert your PDF files. No registration or installation required. Get started in seconds.",
  keywords: "PDF, PDF tools, merge PDF, split PDF, compress PDF, convert PDF, PDF editor, free PDF tools",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
