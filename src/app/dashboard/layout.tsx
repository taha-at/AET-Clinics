import { redirect } from "next/navigation";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { getPortalSession } from "@/lib/auth";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getPortalSession();
  if (!session) {
    redirect("/portal/login");
  }

  return (
    <div className="min-h-screen bg-bg flex flex-col md:flex-row">
      <DashboardSidebar />
      <main className="flex-1 p-6 sm:p-8 bg-bg overflow-y-auto">
        <div className="max-w-6xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
