
import StreamClientProvider from "@/components/providers/StreamClientProvider";

const WorkspaceLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="h-full flex flex-col">


     
      
      
      {/* Main Content */}
      <main className="flex-1 pt-0 overflow-y-scroll">
      <StreamClientProvider>{children}</StreamClientProvider>
      </main>
    </div>
  );
};

export default WorkspaceLayout;
