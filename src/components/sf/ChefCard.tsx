import { useState, type SyntheticEvent } from 'react'
import DishArt from './DishArt'

type DishKind = 'grill' | 'stuffed' | 'sweets' | 'breakfast' | 'salad' | 'feast'

const kindForChefId = (id: number): DishKind => {
  const map: Record<number, DishKind> = { 1: 'grill', 2: 'stuffed', 3: 'sweets', 4: 'breakfast', 5: 'salad', 6: 'feast', 7: 'sweets', 8: 'grill' }
  return map[id] ?? 'feast'
}
import { getChefAverageRating, type Chef } from '../../data/chefs'

interface ChefCardProps {
  chef: Chef
  index: number
  isFavorite: boolean
  onOpen: (chefId: number) => void
  onToggleFavorite: (chefId: number) => void
}

const IconStar = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
  </svg>
)
const IconPin = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
)
const IconClock = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
)
const IconHeart = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" />
  </svg>
)
const IconArrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
)

const getChefInitial = (name: string): string => {
  const cleaned = name.trim().replace(/^الشيف\s+/, '')
  return cleaned.match(/[\u0621-\u064A]/)?.[0] ?? cleaned.charAt(0)
}

const ChefCard = ({ chef, index, isFavorite, onOpen, onToggleFavorite }: ChefCardProps) => {
  const [photoFailed, setPhotoFailed] = useState(false)
  const rating = getChefAverageRating(chef)
  const photo = chef.dishes[0]?.photo
  const tintIndex = (chef.id - 1) % 6

  const handlePhotoError = (e: SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.style.display = 'none'
    setPhotoFailed(true)
  }

  return (
    <article className="sf-card" style={{ animationDelay: `${index * 70}ms`, ['--cv' as string]: `var(--c${tintIndex})` }}>
      <button
        type="button"
        className={`sf-heart ${isFavorite ? 'sf-heart-on' : ''}`}
        aria-pressed={isFavorite}
        aria-label={`${isFavorite ? 'شيل' : 'ضيف'} ${chef.name} ${isFavorite ? 'من' : 'للمفضلة'}`}
        onClick={(e) => {
          e.stopPropagation()
          onToggleFavorite(chef.id)
        }}
      >
        <IconHeart />
      </button>

      <div className="sf-cover">
        <span className="sf-mono" aria-hidden="true">{getChefInitial(chef.name)}</span>
        <DishArt kind={kindForChefId(chef.id)} />
        {photo && !photoFailed && (
          <img
            className="sf-cover-photo"
            src={photo}
            alt=""
            loading="lazy"
            onError={handlePhotoError}
          />
        )}
        <span className="sf-rate sf-num"><IconStar />{rating.toFixed(1)}</span>
        {rating === 5 && <span className="sf-top-badge">الأعلى تقييماً</span>}
      </div>

      <div className="sf-body">
        <h3 className="sf-chef-name">
          <button type="button" className="sf-open" onClick={() => onOpen(chef.id)}>
            {chef.name}
          </button>
        </h3>
        <div className="sf-meta">
          <span><IconPin />{chef.area}</span>
          <span><IconClock /><bdi dir="rtl">{chef.deliveryTime}</bdi></span>
        </div>
        <span className="sf-sig">طبق المميز: <b>{chef.signatureDish}</b></span>
        <p className="sf-bio">{chef.bio}</p>
        <div className="sf-foot">
          <div className="sf-price">
            <span>من </span>
            <b className="sf-num"><bdi dir="ltr">{chef.startingPrice.toLocaleString('en')}</bdi></b>
            <small> جنيه</small>
          </div>
          <span className="sf-go" aria-hidden="true">شوف المنيو <IconArrow /></span>
        </div>
      </div>
    </article>
  )
}

export default ChefCard


