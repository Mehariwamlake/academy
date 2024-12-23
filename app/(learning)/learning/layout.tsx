import Navbar from "./_components/Navbar";
import Sidebar from "./_components/Sidebar";

const LearingLayout = ({ children }: { children: React.ReactNode }) => {
    return (
      <div className="h-full flex flex-col">
        {/* Navbar Section */}
        <div className="h-[80px]  w-full z-50">
          <Navbar />
        </div>
  
        {/* Sidebar Section (Hidden on mobile) */}
        <div className="hidden md:flex h-full w-[250px] flex-col fixed inset-y-0 z-50">
          <Sidebar />
        </div>
  
        {/* Main Content */}
        <main className="flex-1 md:pl-[250px] pt-0 overflow-y-scroll">
          {children}
        </main>
      </div>
    );
  };
  
  export default LearingLayout;
  