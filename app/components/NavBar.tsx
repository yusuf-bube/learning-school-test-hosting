import Link from "next/link";
import MaxWidthWrapper from "./MaxWidthWrapper";

const NavBar = () => {
  return (
    <nav className="flex justify-center border-b border-border h-16">
      <MaxWidthWrapper>
        <div className="flex space-x-2">
          <Link href={"/"}>Home</Link>
          <Link href={"/learn"}>Learn</Link>
          <Link href={"/components_show"}>Components</Link>
        </div>
      </MaxWidthWrapper>
    </nav>
  );
};

export default NavBar;
