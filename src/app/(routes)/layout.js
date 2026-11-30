import Footer from "@/app/components/(alle_sider)/Footer";

export default function RoutesLayout({children}) {
  return (
    <>
      <main>{children}</main>
      <Footer />
    </>
  );
}
