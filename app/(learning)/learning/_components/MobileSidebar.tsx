'use client';

import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import Sidebar from "./Sidebar";
import { motion } from "framer-motion"; // Import Framer Motion

// Define variants for the button, sheet, and sidebar components
const buttonVariants = {
  primary: "bg-primary text-white hover:bg-primary/90",
  secondary: "bg-secondary text-muted-foreground hover:bg-secondary/80",
  outline: "border border-primary text-primary hover:bg-primary/10",
};

const sheetVariants = {
  left: "p-0 border-l-none w-auto",
  right: "p-0 border-r-none w-auto",
  top: "p-4 border-t-none h-auto",
  bottom: "p-4 border-b-none h-auto",
};

const MobileSidebar = () => {
  const buttonVariant = "outline";  // You can set this dynamically based on user action or props

  return (
    <Sheet>
      <SheetTrigger asChild>
        {/* Button with motion animation */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <Button
            variant={buttonVariant}
            size={"icon"}
            className={`flex md:hidden mr-2 ${buttonVariants[buttonVariant]}`}
          >
            <Menu />
          </Button>
        </motion.div>
      </SheetTrigger>

      <SheetContent
        side={"left"}
        className={sheetVariants.left}
      >
        {/* Sidebar with motion for sliding effect */}
        <motion.div
          initial={{ x: "-100%" }} // Sidebar starts off-screen
          animate={{ x: 0 }} // Sidebar moves into view
          exit={{ x: "-100%" }} // Sidebar moves out of view when closed
          transition={{ type: "spring", stiffness: 300 }}
        >
          <Sidebar />
        </motion.div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileSidebar;
