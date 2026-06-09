import "./globals.css";

export const metadata = {
  title: "ML Playground",
  description: "Interactive Machine Learning Playground",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-black">
        {children}
      </body>
    </html>
  );
}