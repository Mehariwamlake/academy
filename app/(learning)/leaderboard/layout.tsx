

const WorkspaceLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="h-full flex flex-col">


     
      
      {/* Main Content */}
      <main className="flex-1 pt-0">
        {children}
      </main>
    </div>
  );
};

export default WorkspaceLayout;
