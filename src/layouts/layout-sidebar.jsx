
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarRail,
  SidebarInset,
  SidebarTrigger,
} from "@/components/animate-ui/components/radix/sidebar";

function LayoutSidebar() {
  const user = "teacher"
  return (
    <Sidebar>

      {
        user === "student" && (<SidebarHeader><SidebarMenu>
          <SidebarMenuItem>Home</SidebarMenuItem>
          <SidebarMenuItem>Users</SidebarMenuItem>
          <SidebarMenuItem>Settings</SidebarMenuItem>
        </SidebarMenu>
        </SidebarHeader>)
      }


      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Management</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>Projects</SidebarMenuItem>
            <SidebarMenuItem>Teams</SidebarMenuItem>
            <SidebarMenuItem>Reports</SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Resources</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>Docs</SidebarMenuItem>
            <SidebarMenuItem>API</SidebarMenuItem>
            <SidebarMenuItem>Support</SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>Profile</SidebarMenuItem>
          <SidebarMenuItem>Settings</SidebarMenuItem>
          <SidebarMenuItem>Logout</SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
      <SidebarInset>
        <SidebarTrigger />
      </SidebarInset>
    </Sidebar>
  );
}

export default LayoutSidebar;