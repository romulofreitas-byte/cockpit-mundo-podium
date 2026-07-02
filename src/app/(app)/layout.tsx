import { AmbientShell } from "@/components/podium/AmbientShell";
import { ClientAppChrome } from "@/components/layout/ClientAppChrome";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AmbientShell>
      <ClientAppChrome>{children}</ClientAppChrome>
    </AmbientShell>
  );
}
