export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="ambient-grid absolute inset-0" />
      <div className="absolute -left-40 top-[-12rem] h-[34rem] w-[34rem] rounded-full bg-accent/10 blur-[120px]" />
      <div className="absolute -right-48 top-[12rem] h-[30rem] w-[30rem] rounded-full bg-accent-2/8 blur-[130px]" />
      <div className="absolute bottom-[-18rem] left-1/2 h-[36rem] w-[44rem] -translate-x-1/2 rounded-full bg-accent/5 blur-[140px]" />
      <div className="noise-overlay absolute inset-0" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/25 to-transparent" />
    </div>
  )
}
