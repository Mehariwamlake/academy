import Navbar from "./../../_components/Navbar";
import Sidebar from "./../../_components/Sidebar";

const WorkspaceLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="h-full flex flex-col">


      {/* Sidebar Section (Hidden on mobile) */}
      <div className="hidden md:flex h-full w-[250px] flex-col fixed inset-y-0 z-50">
        <Sidebar />
      </div>

      {/* Navbar Section */}
      <div className="h-[80px]  w-full z-50">
        <Navbar />
      </div>
      
      {/* Main Content */}
      <main className="flex-1 md:pl-[250px] pt-0 overflow-y-scroll">
        {children}
      </main>
    </div>
  );
};

export default WorkspaceLayout;
