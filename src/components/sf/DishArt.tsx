import type { ReactNode } from 'react'

interface DishArtProps {
  kind: 'grill' | 'stuffed' | 'sweets' | 'breakfast' | 'salad' | 'feast'
  className?: string
}

const DishArt = ({ kind, className }: DishArtProps) => {
  let shapes: ReactNode = null

  if (kind === 'grill') {
    const rows = [0, 1, 2].map((i) => {
      const y = 50 + i * 18
      const bars = [0, 1, 2, 3].map((j) => (
        <rect
          key={`b-${i}-${j}`}
          x={66 + j * 18}
          y={y - 7}
          width={15}
          height={14}
          rx={5}
          fill={(i + j) % 2 ? '#8a3418' : '#c44a24'}
        />
      ))
      return (
        <g key={`r-${i}`}>
          <line x1={58} x2={142} y1={y} y2={y} stroke="#a0643a" strokeWidth={3} strokeLinecap="round" />
          {bars}
        </g>
      )
    })
    shapes = (
      <>
        {rows}
        <circle cx={76} cy={90} r={6} fill="#e23d1f" />
        <circle cx={124} cy={46} r={5} fill="#e23d1f" />
      </>
    )
  }

  if (kind === 'stuffed') {
    shapes = (
      <>
        {([[78, 56], [104, 48], [126, 64], [84, 84], [112, 88]] as const).map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={14} fill="#6b8f3a" />
            <circle cx={x} cy={y} r={9} fill="#8fb35a" />
            <circle cx={x} cy={y} r={3.5} fill="#d9e8a8" />
          </g>
        ))}
      </>
    )
  }

  if (kind === 'sweets') {
    shapes = (
      <>
        {([[78, 54], [104, 48], [128, 60], [84, 82], [110, 88], [132, 84]] as const).map(([x, y], i) => (
          <g key={i}>
            <g transform={`translate(${x} ${y}) rotate(45)`}>
              <rect x={-11} y={-11} width={22} height={22} rx={4} fill="#d48a14" />
              <rect x={-7} y={-7} width={14} height={14} rx={2} fill="#f5c852" />
            </g>
            <circle cx={x} cy={y} r={3} fill="#6b8f3a" />
          </g>
        ))}
      </>
    )
  }

  if (kind === 'breakfast') {
    shapes = (
      <>
        <circle cx={82} cy={60} r={19} fill="#8a5a2b" />
        <circle cx={82} cy={60} r={13} fill="#b98a4f" />
        <circle cx={78} cy={56} r={2.5} fill="#e8c27a" />
        <circle cx={87} cy={63} r={2.5} fill="#e8c27a" />
        {([[120, 50], [128, 74], [104, 88]] as const).map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={10} fill="#6b4a22" />
            <circle cx={x - 3} cy={y - 2} r={1.6} fill="#8fb35a" />
            <circle cx={x + 3} cy={y + 2} r={1.6} fill="#8fb35a" />
          </g>
        ))}
        <ellipse cx={72} cy={92} rx={15} ry={7} fill="#e8c27a" />
      </>
    )
  }

  if (kind === 'salad') {
    shapes = (
      <>
        {([[80, 56, -30], [104, 50, 20], [124, 62, 50], [86, 82, 30], [112, 84, -20]] as const).map(([x, y, r], i) => (
          <g key={i}>
            <ellipse cx={x} cy={y} rx={17} ry={9} fill="#4aa564" transform={`rotate(${r} ${x} ${y})`} />
            <ellipse cx={x} cy={y} rx={9} ry={3} fill="#7fcf8c" transform={`rotate(${r} ${x} ${y})`} />
          </g>
        ))}
        {([[96, 68], [120, 80], [74, 70]] as const).map(([x, y], i) => (
          <circle key={`t-${i}`} cx={x} cy={y} r={7} fill="#e23d1f" />
        ))}
        <circle cx={100} cy={92} r={7} fill="#d3ebb0" stroke="#6b8f3a" strokeWidth={2} />
      </>
    )
  }

  if (kind === 'feast') {
    shapes = (
      <>
        <circle cx={100} cy={68} r={18} fill="#c75a2a" />
        <circle cx={100} cy={68} r={10} fill="#e88b4e" />
        {([[68, 52], [132, 52], [68, 86], [132, 86]] as const).map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={12} fill={['#6b8f3a', '#d48a14', '#a8321a', '#4aa564'][i]} />
            <circle cx={x} cy={y} r={5} fill="#ffffff55" />
          </g>
        ))}
      </>
    )
  }

  return (
    <svg viewBox="0 0 200 134" aria-hidden="true" className={className}>
      <path className="sf-steam" d="M82 18c-9-7 8-11 0-20" />
      <path className="sf-steam sf-st2" d="M100 14c-9-7 8-11 0-20" />
      <path className="sf-steam sf-st3" d="M118 18c-9-7 8-11 0-20" />
      <ellipse cx={100} cy={124} rx={64} ry={8} fill="#0000001a" />
      <g className="sf-plate">
        <circle cx={100} cy={68} r={56} fill="#fff" />
        <circle cx={100} cy={68} r={45} fill="#fff4e8" stroke="#0000000d" />
        {shapes}
      </g>
    </svg>
  )
}


export default DishArt
