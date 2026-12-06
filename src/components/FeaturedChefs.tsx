import type { SyntheticEvent } from 'react'
import type { Chef } from '../data/chefs'
import { chefImages, chefImageFallback } from '../data/chefImages'
import { ClockIcon, PinIcon, StarIcon } from './icons/index'

interface FeaturedChefsProps {
  chefs: Chef[]
  onChefClick?: (chefId: number) => void
}

const STAR_SIZE = 16
const STAR_GAP = 2
const STAR_ROW_WIDTH = STAR_SIZE * 5 + STAR_GAP * 4

const RatingStars = ({ rating }: { rating: number }) => {
  const fillPercent = Math.max(0, Math.min(100, (rating / 5) * 100))
  const starStyle = { width: STAR_SIZE, height: STAR_SIZE, flexShrink: 0 } as const

  return (
    <span
      style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
      aria-label={`التقييم ${rating} من 5`}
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
            color: '#f59e0b',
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
      <span style={{ fontSize: '14px', fontWeight: 600, color: '#374151', lineHeight: 1 }}>
        {rating.toFixed(1)}
      </span>
    </span>
  )
}

const FeaturedChefs = ({ chefs, onChefClick }: FeaturedChefsProps) => {
  const handleImageError = (e: SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget
    if (img.dataset.fallbackApplied === 'true') return
    img.dataset.fallbackApplied = 'true'
    img.src = chefImageFallback
  }

  return (
    <section className="featured-chefs" id="chefs">
      <div className="featured-container">
        <h2>أشهر الشيفات</h2>
        <div className="chefs-grid">
          {chefs.map((chef) => (
            <div key={chef.id} className="chef-card" style={{ cursor: 'pointer' }} onClick={() => onChefClick?.(chef.id)}>
              <img
                className="chef-image"
                src={chefImages[chef.id] ?? chefImageFallback}
                alt={chef.name}
                loading="lazy"
                onError={handleImageError}
              />
              <div className="chef-info">
                <h3 className="chef-name">{chef.name}</h3>
                <p className="chef-area" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <PinIcon style={{ width: 16, height: 16, flexShrink: 0 }} />
                  <span>{chef.area}</span>
                </p>
                <div className="chef-rating" style={{ margin: '8px 0' }}>
                  <RatingStars rating={chef.rating} />
                </div>
                <p className="chef-delivery" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <ClockIcon style={{ width: 16, height: 16, flexShrink: 0 }} />
                  <span>{chef.deliveryTime}</span>
                </p>
                <p className="chef-price">
                  من {chef.startingPrice} جنيه
                </p>
                <p className="chef-signature" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <StarIcon filled={true} style={{ width: 16, height: 16, flexShrink: 0, color: '#f59e0b' }} />
                  <span>طبق مميز: {chef.signatureDish}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturedChefs
