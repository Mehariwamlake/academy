// Corrected HomeLayout.tsx
import Footer from "@/components/layout/Footer";
import Topbar from "@/components/layout/Topbar";
import StarsCanvas from "@/features/home/components/StarBackground";

const HomeLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <StarsCanvas />
      <Topbar />
      {children}
      <Footer />
    </>
  );
};

export default HomeLayout;
