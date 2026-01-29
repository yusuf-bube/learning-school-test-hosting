import { SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "./AppSidebar";
import NavBar from "./NavBar";
import MDXPage from "./MDXPage";
import Footer from "./Footer";
import { PageContentType } from "../entities/PageContentType";

const PageContent = ({ pageMDXText, sidebarItems }: PageContentType) => {
  return (
    <main className="flex w-full justify-center">
      <SidebarTrigger className="absolute top-1 left-1" />
      <AppSidebar sidebarItems={sidebarItems} />
      <div className="flex w-full flex-col">
        <NavBar />
        <MDXPage pageMDXText={pageMDXText} />
        <Footer />
      </div>
    </main>
  );
};

export default PageContent;
