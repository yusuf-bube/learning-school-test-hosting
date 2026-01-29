import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { ChevronDown } from "lucide-react";
import React, { ReactNode } from "react";
import NavLink from "./NavLink";
import SidebarItem from "../entities/SidebarItem";

const AppSidebar = ({ sidebarItems }: { sidebarItems: SidebarItem[] }) => {
  return (
    <aside>
      <Sidebar>
        <SidebarContent className="p-[5px]">
          <SidebarTrigger>
            <span>Help</span>
            <ChevronDown className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180" />
          </SidebarTrigger>
          <CustomSidebarGroup sidebarItems={sidebarItems} />
        </SidebarContent>
      </Sidebar>
    </aside>
  );
};

export default AppSidebar;

const CustomSidebarItem = ({
  children,
  href,
}: {
  children: ReactNode;
  href: string;
}) => {
  return <NavLink href={href}>{children}</NavLink>;
};

const CustomSidebarLabel = ({ label }: { label: string }) => {
  return (
    <SidebarGroupLabel className="text-sidebar-foreground font-medium text-sm">
      {label}
    </SidebarGroupLabel>
  );
};

const CustomSidebarGroup = ({
  sidebarItems,
}: {
  sidebarItems: SidebarItem[];
}) => {
  return (
    <SidebarGroup>
      <CustomSidebarLabel label="Introduction Label" />
      {sidebarItems?.map((item) => (
        <CustomSidebarItem key={item.id} href={item.id}>
          {item.title}
        </CustomSidebarItem>
      ))}
    </SidebarGroup>
  );
};
