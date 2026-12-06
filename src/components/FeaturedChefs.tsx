import type { Chef } from '../data/chefs'
import { ClockIcon, PinIcon, StarIcon } from './icons/index'

interface FeaturedChefsProps {
  chefs: Chef[]
}

const chefImages = [
  'https://images.unsplash.com/photo-1653233797467-1a528819fd4f?w=400&h=300&fit=crop&crop=center',
  'https://images.unsplash.com/photo-1572715376701-98568319fd0b?w=400&h=300&fit=crop&crop=center',
  'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=400&h=300&fit=crop&crop=center',
  'https://images.unsplash.com/photo-1681270543584-8e541a1bb056?w=400&h=300&fit=crop&crop=center',
  'https://images.unsplash.com/photo-1577219492769-b63a779fac28?w=400&h=300&fit=crop&crop=center',
  'https://images.unsplash.com/photo-1622021142947-da7dedc7c39a?w=400&h=300&fit=crop&crop=center',
  'https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=400&h=300&fit=crop&crop=center',
  'https://images.unsplash.com/photo-1514986888952-8cd320577b68?w=400&h=300&fit=crop&crop=center'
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