

const WorkspaceLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="h-full flex flex-col">


      
      
      {/* Main Content */}
      <main className="flex-1 md:pl-[250px] pt-0 overflow-y-scroll">
        {children}
      </main>
    </div>
  );
};

export default WorkspaceLayout;
