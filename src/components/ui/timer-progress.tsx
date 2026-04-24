const RADIUS = 80;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const SVG_SIZE = 360;

export const TimerProgress = ({
  time,
  progress, // 0 to 1
}: {
  time: string;
  progress: number;
}) => {
  const offset = CIRCUMFERENCE * (1 - progress);

  return (
    <div className="timer_progress_container">
      <svg 
        width={SVG_SIZE} 
        height={SVG_SIZE} 
        viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`}
        role="img"
        aria-label={`Timer progress: ${time} remaining`}
      >
        {/* Background circle for contrast */}
        <circle
          cx={SVG_SIZE / 2}
          cy={SVG_SIZE / 2}
          r={RADIUS + 15}
          fill="rgba(83, 74, 183, 0.08)"
        />

        {/* Track */}
        <circle
          cx={SVG_SIZE / 2}
          cy={SVG_SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="rgba(213, 215, 218, 0.2)"
          strokeWidth={10}
        />

        {/* Progress ring */}
        <circle
          cx={SVG_SIZE / 2}
          cy={SVG_SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="#534AB7"
          strokeWidth={10}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${SVG_SIZE / 2} ${SVG_SIZE / 2})`}
          style={{ transition: "stroke-dashoffset 1s linear" }}
          role="presentation"
        />

        {/* Time label - positioned in center with extra spacing */}
        <text
          x={SVG_SIZE / 2}
          y={SVG_SIZE / 2 + 8}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={52}
          fontWeight={700}
          fill="#ffffff"
          letterSpacing={-1}
          aria-hidden="true"
        >
          {time}
        </text>
      </svg>
    </div>
  );
};