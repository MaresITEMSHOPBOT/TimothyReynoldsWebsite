export function StarsBg() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-50"
      style={{
        backgroundImage:
          "radial-gradient(1px 1px at 10% 20%, rgba(242,239,230,0.5), transparent), radial-gradient(1px 1px at 80% 30%, rgba(242,239,230,0.3), transparent), radial-gradient(1px 1px at 30% 70%, rgba(242,239,230,0.4), transparent), radial-gradient(2px 2px at 70% 80%, rgba(92,179,151,0.25), transparent), radial-gradient(1px 1px at 50% 50%, rgba(242,239,230,0.3), transparent), radial-gradient(1px 1px at 15% 90%, rgba(242,239,230,0.35), transparent), radial-gradient(1px 1px at 90% 60%, rgba(242,239,230,0.3), transparent)",
      }}
    />
  );
}
