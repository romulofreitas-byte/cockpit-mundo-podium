export function AmbientShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen bg-navy">
      <div className="podium-ambient pointer-events-none fixed inset-0 z-0" aria-hidden />
      <div className="podium-grid pointer-events-none fixed inset-0 z-0" aria-hidden />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
