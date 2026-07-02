export function AgentOrb() {
  return (
    <div className="relative h-[30px] w-[30px] shrink-0">
      <div
        className="h-full w-full rounded-full"
        style={{
          background: "radial-gradient(circle at 35% 30%, #ffce4d, var(--gold-deep))",
          boxShadow: "0 0 24px rgba(244,183,30,0.45)",
        }}
      />
      <span className="podium-orb-ring absolute inset-[-6px] rounded-full border border-gold/30" />
    </div>
  );
}
