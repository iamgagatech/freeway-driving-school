import type { CSSProperties } from 'react'

interface GearProps {
  className?: string
}

const travel = (shift: string, delay = '0s') =>
  ({ '--shift': shift, '--shift-delay': delay }) as CSSProperties

const Knob = ({ x, y }: { x: number; y: number }) => (
  <>
    <circle cx={x} cy={y} r="24" fill="#F09D34" />
    <circle cx={x} cy={y} r="15.5" fill="none" stroke="#121E33" strokeOpacity="0.35" strokeWidth="2.5" />
  </>
)

/** Five-speed gate with the lever in neutral. */
export function ManualGate({ className }: GearProps) {
  return (
    <svg viewBox="0 0 220 250" aria-hidden="true" focusable="false" className={className}>
      <path
        d="M50 65v120M110 65v120M170 65v120M50 125h120"
        fill="none"
        stroke="currentColor"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <g className="font-display" fontSize="31" fontWeight="600" textAnchor="middle" fill="currentColor">
        <text x="50" y="42">1</text>
        <text x="110" y="42">3</text>
        <text x="170" y="42">5</text>
        <text x="50" y="231">2</text>
        <text x="110" y="231">4</text>
        <text x="170" y="231">R</text>
      </g>
      <g className="knob-x">
        <g className="knob-y" style={travel('-60px', '0.2s')}>
          <Knob x={110} y={125} />
        </g>
      </g>
    </svg>
  )
}

/** Automatic selector with the lever in park. */
export function AutomaticGate({ className }: GearProps) {
  return (
    <svg viewBox="0 0 220 250" aria-hidden="true" focusable="false" className={className}>
      <path d="M136 47v156" fill="none" stroke="currentColor" strokeWidth="13" strokeLinecap="round" />
      <g className="font-display" fontSize="31" fontWeight="600" textAnchor="middle" fill="currentColor">
        <text x="78" y="58">P</text>
        <text x="78" y="110">R</text>
        <text x="78" y="162">N</text>
        <text x="78" y="214">D</text>
      </g>
      <g className="knob-y" style={travel('156px')}>
        <Knob x={136} y={47} />
      </g>
    </svg>
  )
}
