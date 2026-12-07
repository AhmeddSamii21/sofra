
import { StarIcon } from './icons/index'

const STAR_SIZE = 16
const STAR_GAP = 2
const STAR_ROW_WIDTH = STAR_SIZE * 5 + STAR_GAP * 4

interface RatingStarsProps {
  rating: number
}

const RatingStars = ({ rating }: RatingStarsProps) => {
  const fillPercent = Math.max(0, Math.min(100, (rating / 5) * 100))
  const starStyle = { width: STAR_SIZE, height: STAR_SIZE, flexShrink: 0 } as const

  return (
    <span
      style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
      aria-label={`التقييم ${rating.toFixed(1)} من 5`}
      role="img"
    >
      <span
        style={{
          position: 'relative',
          display: 'inline-block',
          width: STAR_ROW_WIDTH,
          height: STAR_SIZE,
          direction: 'ltr',
          verticalAlign: 'middle',
        }}
      >
        <span style={{ display: 'flex', gap: STAR_GAP, color: '#d1d5db' }}>
          {Array.from({ length: 5 }, (_, i) => (
            <StarIcon key={`empty-${i}`} filled={false} style={starStyle} />
          ))}
        </span>
        <span
          style={{
            display: 'flex',
            gap: STAR_GAP,
            color: '#ff5722',
            position: 'absolute',
            top: 0,
            left: 0,
            overflow: 'hidden',
            width: `${fillPercent}%`,
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
          }}
        >
          {Array.from({ length: 5 }, (_, i) => (
            <StarIcon key={`filled-${i}`} filled={true} style={starStyle} />
          ))}
        </span>
      </span>
      <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-color, #374151)', lineHeight: 1 }}>
        {rating.toFixed(1)}
      </span>
    </span>
  )
}

export default RatingStars
