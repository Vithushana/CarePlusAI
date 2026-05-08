function RiskBadge({ risk }) {
  const styles = {
    Low: "bg-emerald-500/20 text-emerald-200 border-emerald-400/30",
    Medium: "bg-amber-500/20 text-amber-200 border-amber-400/30",
    High: "bg-rose-500/20 text-rose-200 border-rose-400/30"
  };

  return (
    <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${styles[risk] || styles.Medium}`}>
      {risk}
    </span>
  );
}

export default RiskBadge;
