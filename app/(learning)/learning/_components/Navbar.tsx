import NavbarRoutes from "@/components/NavbarRoutes";
import MobileSidebar from "./MobileSidebar";
import SearchInput from "@/components/SearchInput";
import Link from "next/link";
import Image from "next/image";

const Navbar = () => {
  return (
    <div className="p-6 w-full h-[80px] flex items-center justify-between md:bg-background bg-secondary z-50">
      {/* Logo Section */}
      <Link href="/" className="hidden md:flex h-full w-[250px] flex-col ml-6">
        <Image src="/logo.png" height={80} width={160} alt="logo" />
      </Link>

      {/* Mobile Sidebar (for smaller screens) */}
      <MobileSidebar />

      {/* Search Input */}
      <SearchInput className="w-full md:max-w-[500px] max-w-none ml-6 md:ml-44" />

      {/* Navbar Routes */}
      <NavbarRoutes />
    </div>
  );
};

export default Navbar;
