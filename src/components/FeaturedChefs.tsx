import type { Chef } from '../data/chefs'
import { ClockIcon, PinIcon, StarIcon } from './icons/index'

interface FeaturedChefsProps {
  chefs: Chef[]
}

const chefImages = [
  'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop&crop=center',
  'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop&crop=center',
  'https://images.unsplash.com/photo-1556911220-dcaaec9b2b1b?w=400&h=300&fit=crop&crop=center',
  'https://images.unsplash.com/photo-1565164144896-3e621ea642bc?w=400&h=300&fit=crop&crop=center',
  'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&crop=center',
  'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop&crop=center',
  'https://images.unsplash.com/photo-1565966320373-8f1ddcd73245?w=400&h=300&fit=crop&crop=center',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=300&fit=crop&crop=center'
]

const FeaturedChefs = ({ chefs }: FeaturedChefsProps) => {
  return (
    <section className="featured-chefs" id="chefs">
      <div className="featured-container">
        <h2>أشهر الشيفات</h2>
        <div className="chefs-grid">
          {chefs.map((chef, index) => (
            <div key={chef.id} className="chef-card">
              <img
                className="chef-image"
                src={chefImages[index]}
                alt={chef.name}
              />
              <div className="chef-info">
                <h3 className="chef-name">{chef.name}</h3>
                <p className="chef-area">{chef.area}</p>
                <div className="chef-rating">
                  <span className="rating-stars">
                    {Array.from({ length: 5 }, (_, i) => {
                      if (i < Math.floor(chef.rating)) {
                        return <StarIcon key={i} filled={true} className="inline-block" />;
                      } else if (i === Math.floor(chef.rating) && chef.rating % 1 >= 0.5) {
                        return <StarIcon key={i} filled={true} className="inline-block" />;
                      } else {
                        return <StarIcon key={i} filled={false} className="inline-block" />;
                      }
                    })}
                  </span>
                  <span>{chef.rating}</span>
                </div>
                <p className="chef-delivery">
                  <ClockIcon className="inline-block mr-1" />
                  {chef.deliveryTime}
                </p>
                <p className="chef-price">
                  <PinIcon className="inline-block mr-1" />
                  من {chef.startingPrice} جنيه
                </p>
                <p className="chef-signature">
                  <StarIcon className="inline-block mr-1" />
                  طبق مميز: {chef.signatureDish}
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