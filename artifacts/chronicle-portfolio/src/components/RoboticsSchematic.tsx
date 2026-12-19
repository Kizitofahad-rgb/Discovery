/**
 * Minimal vector schematic illustrating embedded systems, sensor I/O,
 * microcontroller bus architecture, and closed-loop actuator control.
 */
export function RoboticsSchematic() {
  return (
    <svg
      viewBox="0 0 360 220"
      className="w-full h-auto text-[var(--accent)]"
      role="img"
      aria-label="Embedded systems and robotics control loop diagram"
    >
      <defs>
        <linearGradient id="sch-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.22" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.04" />
        </linearGradient>
      </defs>

      {/* Subtle guide grid */}
      <g stroke="currentColor" strokeOpacity="0.08" strokeWidth="1">
        <line x1="20" y1="50" x2="340" y2="50" />
        <line x1="20" y1="110" x2="340" y2="110" />
        <line x1="20" y1="170" x2="340" y2="170" />
        <line x1="90" y1="20" x2="90" y2="200" />
        <line x1="180" y1="20" x2="180" y2="200" />
        <line x1="270" y1="20" x2="270" y2="200" />
      </g>

      {/* Signal traces */}
      <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.55">
        <path d="M 96 65 L 138 65 L 138 92 L 152 92" />
        <path d="M 96 155 L 138 155 L 138 128 L 152 128" />
        <path d="M 218 92 L 234 92 L 234 65 L 264 65" />
        <path d="M 218 128 L 234 128 L 234 155 L 264 155" />
        <path
          d="M 298 175 L 298 192 L 62 192 L 62 175"
          strokeDasharray="4 4"
          strokeOpacity="0.4"
        />
      </g>

      {/* Left: Sensor Array Node */}
      <g>
        <rect
          x="28"
          y="46"
          width="68"
          height="38"
          rx="8"
          fill="url(#sch-grad)"
          stroke="currentColor"
          strokeOpacity="0.4"
        />
        <text
          x="62"
          y="63"
          textAnchor="middle"
          className="fill-[var(--text-primary)] font-mono text-[9px] font-medium"
        >
          IMU / LIDAR
        </text>
        <text
          x="62"
          y="75"
          textAnchor="middle"
          className="fill-[var(--text-muted)] font-mono text-[7.5px]"
        >
          I2C · SPI
        </text>
      </g>

      {/* Left Bottom: Telemetry / Power */}
      <g>
        <rect
          x="28"
          y="136"
          width="68"
          height="38"
          rx="8"
          fill="url(#sch-grad)"
          stroke="currentColor"
          strokeOpacity="0.4"
        />
        <text
          x="62"
          y="153"
          textAnchor="middle"
          className="fill-[var(--text-primary)] font-mono text-[9px] font-medium"
        >
          ENCODERS
        </text>
        <text
          x="62"
          y="165"
          textAnchor="middle"
          className="fill-[var(--text-muted)] font-mono text-[7.5px]"
        >
          Feedback Loop
        </text>
      </g>

      {/* Center: Microcontroller Core */}
      <g>
        <rect
          x="152"
          y="74"
          width="66"
          height="72"
          rx="10"
          fill="var(--bg-surface-elevated)"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        {/* IC Pins */}
        <g stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.2">
          <line x1="168" y1="68" x2="168" y2="74" />
          <line x1="185" y1="68" x2="185" y2="74" />
          <line x1="202" y1="68" x2="202" y2="74" />
          <line x1="168" y1="146" x2="168" y2="152" />
          <line x1="185" y1="146" x2="185" y2="152" />
          <line x1="202" y1="146" x2="202" y2="152" />
        </g>
        <text
          x="185"
          y="105"
          textAnchor="middle"
          className="fill-[var(--text-primary)] font-mono text-[10px] font-semibold"
        >
          MCU CORE
        </text>
        <text
          x="185"
          y="120"
          textAnchor="middle"
          className="fill-[var(--text-muted)] font-mono text-[7.5px]"
        >
          RTOS · Control
        </text>
        <circle cx="185" cy="134" r="2.2" fill="currentColor" fillOpacity="0.7" />
      </g>

      {/* Right Top: Motor Drivers */}
      <g>
        <rect
          x="264"
          y="46"
          width="68"
          height="38"
          rx="8"
          fill="url(#sch-grad)"
          stroke="currentColor"
          strokeOpacity="0.4"
        />
        <text
          x="298"
          y="63"
          textAnchor="middle"
          className="fill-[var(--text-primary)] font-mono text-[9px] font-medium"
        >
          ACTUATORS
        </text>
        <text
          x="298"
          y="75"
          textAnchor="middle"
          className="fill-[var(--text-muted)] font-mono text-[7.5px]"
        >
          PWM · H-Bridge
        </text>
      </g>

      {/* Right Bottom: Kinematics */}
      <g>
        <rect
          x="264"
          y="136"
          width="68"
          height="38"
          rx="8"
          fill="url(#sch-grad)"
          stroke="currentColor"
          strokeOpacity="0.4"
        />
        <text
          x="298"
          y="153"
          textAnchor="middle"
          className="fill-[var(--text-primary)] font-mono text-[9px] font-medium"
        >
          KINEMATICS
        </text>
        <text
          x="298"
          y="165"
          textAnchor="middle"
          className="fill-[var(--text-muted)] font-mono text-[7.5px]"
        >
          PID Tuning
        </text>
      </g>

      {/* Bottom caption inside diagram */}
      <text
        x="180"
        y="207"
        textAnchor="middle"
        className="fill-[var(--text-muted)] font-mono text-[8px]"
      >
        closed-loop state feedback
      </text>
    </svg>
  );
}
