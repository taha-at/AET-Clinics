import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingActions from "@/components/layout/FloatingActions";
import { ClinicJsonLd } from "@/components/seo/JsonLd";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <ClinicJsonLd />
      <Navbar />
      {children}
      <Footer />
      <FloatingActions />
    </>
  );
}
