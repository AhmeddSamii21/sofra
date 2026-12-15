import { useMemo, useState } from 'react'
import { chefs } from '../data/chefs'

interface DishesPageProps {
  onChefClick: (chefId: number) => void
}

interface DishEntry {
  chefId: number
  chefName: string
  area: string
  name: string
  price: number
  description: string
  photo: string
}

const allDishes: DishEntry[] = chefs.flatMap((chef) =>
  chef.dishes.map((dish) => ({
    chefId: chef.id,
    chefName: chef.name,
    area: chef.area,
    name: dish.name,
    price: dish.price,
    description: dish.description,
    photo: dish.photo,
  })),
)

const normalize = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')

const DishesPage = ({ onChefClick }: DishesPageProps) => {
  const [query, setQuery] = useState('')

  const filteredDishes = useMemo(() => {
    const normalized = normalize(query)
    if (!normalized) return allDishes
    return allDishes.filter(
      (dish) =>
        normalize(dish.name).includes(normalized) ||
        normalize(dish.chefName).includes(normalized) ||
        normalize(dish.area).includes(normalized),
    )
  }, [query])

  return (
    <section className="list-page dishes-list-page">
      <header className="list-hero">
        <h1>الأطباق</h1>
        <p>{allDishes.length} طبقاً منزلياً من شيفات سفرة، اختر طبقك وتعرّف على الشيف الذي يقدمه.</p>
        <form className="dishes-search" onSubmit={(event) => event.preventDefault()}>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="ابحث عن طبق أو شيف أو منطقة"
            aria-label="ابحث عن طبق أو شيف أو منطقة"
          />
        </form>
      </header>

      {filteredDishes.length > 0 ? (
        <div className="dishes-catalog sf-stagger">
          {filteredDishes.map((dish) => (
            <button
              key={`${dish.chefId}-${dish.name}`}
              type="button"
              className="dish-catalog-card"
              onClick={() => onChefClick(dish.chefId)}
            >
              <img src={dish.photo} alt={dish.name} loading="lazy" />
              <span className="dish-catalog-info">
                <span className="dish-catalog-name">{dish.name}</span>{' '}
                <span className="dish-catalog-chef">
                  {dish.chefName} · {dish.area}
                </span>{' '}
                <span className="dish-catalog-price"><bdi dir="ltr">{dish.price}</bdi> جنيه</span>
              </span>
            </button>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>لم نجد طبقاً مطابقاً لبحثك</p>
          <button type="button" className="empty-cta" onClick={() => setQuery('')}>
            عرض كل الأطباق
          </button>
        </div>
      )}
    </section>
  )
}

export default DishesPage
