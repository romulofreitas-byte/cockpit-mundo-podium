import { AmbientShell } from "@/components/podium/AmbientShell";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AmbientShell>
      <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-12">
        {children}
      </div>
    </AmbientShell>
  );
}
