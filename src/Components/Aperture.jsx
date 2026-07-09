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
        stroke="rgba(34,211,238,0.18)"
        strokeWidth="1.5"
      />
      {arr.map((_, i) => (
        <path
          key={i}
          className="blade"
          d="M150,150 L150,14 L246,58 Z"
          fill="url(#apGrad)"
          opacity={0.78 + 0.2 * ((i % 3) / 2)}
          transform={`rotate(${(360 / blades) * i} 150 150)`}
        />
      ))}
      <defs>
        {/* fixed in canvas space (not per-blade) so each rotated blade
            catches a different slice of the gradient, like coated glass
            under a single light source rather than one repeated triangle */}
        <linearGradient
          id="apGrad"
          gradientUnits="userSpaceOnUse"
          x1="20"
          y1="20"
          x2="280"
          y2="280"
        >
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="30%" stopColor="#3B5BFF" />
          <stop offset="55%" stopColor="#22D3EE" />
          <stop offset="78%" stopColor="#FFB86B" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      <style>{`@keyframes spin{ to{ transform: rotate(360deg); } }`}</style>
    </svg>
  );
}
export default Aperture;
