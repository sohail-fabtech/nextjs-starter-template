

import { SidebarProvider } from "@/components/animate-ui/components/radix/sidebar";
import LayoutSidebar from "./layout-sidebar";
import LayoutNav from "./layout-nav";

export default function DashboardLayout({ children }) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <LayoutSidebar />
        <div className="flex-1 flex flex-col">
          <LayoutNav />
          <main className="bg-background p-6 flex-1">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
