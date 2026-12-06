export default function MovingCars() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Car moving from left to right */}
      <div
        className="absolute left-0 top-[20%] opacity-90"
        style={{ animation: 'moving-cars-drive-right 15s linear infinite' }}
      >
        <div className="-rotate-6">
          <div className="flex items-center justify-center rounded-full border border-white/20 bg-white/10 p-1.5 shadow-lg backdrop-blur-md">
            <span
              className="material-symbols-outlined text-[28px] text-white"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              directions_car
            </span>
          </div>
        </div>
      </div>

      {/* Car moving from right to left */}
      <div
        className="absolute bottom-[25%] right-0 opacity-90"
        style={{ animation: 'moving-cars-drive-left 18s linear infinite' }}
      >
        <div className="rotate-6">
          <div className="flex items-center justify-center rounded-full border border-white/20 bg-white/10 p-1.5 shadow-lg backdrop-blur-md">
            <span
              className="material-symbols-outlined text-[28px] text-emerald-400"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              local_taxi
            </span>
          </div>
        </div>
      </div>

      <style>
        {`@keyframes moving-cars-drive-right {
  from {
    transform: translateX(-100px);
  }
  to {
    transform: translateX(100vw);
  }
}

@keyframes moving-cars-drive-left {
  from {
    transform: translateX(100px);
  }
  to {
    transform: translateX(-100vw);
  }
}`}
      </style>
    </div>
  );
}