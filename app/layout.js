import Navbar from "@/components/Navbar";
import "./globals.css";
import Footer from "@/components/Footer";

export const metadata = {
  title: "My Next.js App",
  description: "A simple app built with Next.js and Tailwind CSS",
  keywords: ["Next.js", "Tailwind", "React", "App"],
  authors: [{ name: "Jamsheed" }],
  
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        <Navbar/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
