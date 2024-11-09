// components/ui/ScrollableContent.tsx
import React, { ReactNode } from "react";

interface ScrollableContentProps {
  children: ReactNode;
}

const ScrollableContent = ({ children }: ScrollableContentProps) => {
  return (
    <div className="overflow-y-auto max-h-screen">
      {children}
    </div>
  );
};

export default ScrollableContent;
