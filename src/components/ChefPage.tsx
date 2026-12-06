import { useState } from 'react'
import type { SyntheticEvent } from 'react'
import type { Chef, Dish } from '../data/chefs'
import { chefImages, chefImageFallback } from '../data/chefImages'
import DishModal from './DishModal'

interface ChefPageProps {
  chef: Chef
  onAddToCart: (chefId: number, dishName: string, quantity: number) => void
}

const ChefPage = ({ chef, onAddToCart }: ChefPageProps) => {
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null)

  const handleImageError = (e: SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget
    if (img.dataset.fallbackApplied === 'true') return
    img.dataset.fallbackApplied = 'true'
    img.src = chefImageFallback
  }

  const handleDishClick = (dish: Dish) => {
    setSelectedDish(dish)
  }

  return (
    <section className="chef-page">
      <div className="chef-hero">
        <img
          className="chef-avatar"
          src={chefImages[chef.id] ?? chefImageFallback}
          alt={chef.name}
          loading="lazy"
          onError={handleImageError}
        />
        <div className="chef-info">
          <h1 className="chef-name">{chef.name}</h1>
          <div className="chef-meta">
            <span>{chef.area}</span>
            <span>التقييم {chef.rating.toFixed(1)}</span>
            <span>{chef.deliveryTime}</span>
            <span>ابتدأ من {chef.startingPrice} جنيه</span>
          </div>
          <p className="chef-signature">أشهر أطباقه: {chef.signatureDish}</p>
          <p className="chef-bio">{chef.bio}</p>
        </div>
      </div>

      <div className="chef-dishes">
        <h2>الأطباق</h2>
        {chef.dishes.map((dish) => (
          <div key={dish.name} className="chef-dish-card" onClick={() => handleDishClick(dish)}>
            <img className="dish-photo" src={dish.photo} alt={dish.name} onError={handleImageError} />
            <div className="dish-info">
              <h3 className="dish-name">{dish.name}</h3>
              <p className="dish-price">{dish.price} جنيه</p>
              <p className="dish-desc">{dish.description}</p>
            </div>
          </div>
        ))}
      </div>

      {selectedDish && (
        <DishModal chef={chef} dish={selectedDish} onClose={() => setSelectedDish(null)} onAddToCart={onAddToCart} />
      )}
    </section>
  )
}

export default ChefPage
