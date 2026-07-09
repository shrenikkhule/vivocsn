function Aperture({ size = 28, spin = false, blades = 8, className = "" }) {
  const arr = Array.from({ length: blades });
  return (
    <svg
      viewBox="0 0 300 300"
      width={size}
      height={size}
      className={className}
      style={spin ? { animation: "spin 12s linear infinite" } : {}}
    >
      <circle
        cx="150"
        cy="150"
        r="146"
        fill="none"
        stroke="rgba(255,255,255,0.15)"
        strokeWidth="1.5"
      />
      {arr.map((_, i) => (
        <path
          key={i}
          className="blade"
          d="M150,150 L150,14 L246,58 Z"
          fill="url(#apGrad)"
          opacity="0.92"
          transform={`rotate(${(360 / blades) * i} 150 150)`}
        />
      ))}
      <defs>
        <linearGradient id="apGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="55%" stopColor="#3B5BFF" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      <style>{`@keyframes spin{ to{ transform: rotate(360deg); } }`}</style>
    </svg>
  );
}
export default Aperture;
