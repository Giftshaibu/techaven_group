import { Header } from "@/components/layout/interactive";
import { Footer } from "@/components/layout/footer";
export default function Marketing({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
