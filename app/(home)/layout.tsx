import Footer from "@/components/layout/Footer"
import Topbar from "@/components/layout/Topbar"


const HomeLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Topbar />
      
      {children}
      <Footer />
    </>
  )
}

export default HomeLayout