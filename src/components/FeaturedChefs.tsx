import type { Chef } from '../data/chefs'

interface FeaturedChefsProps {
  chefs: Chef[]
}

const FeaturedChefs = ({ chefs }: FeaturedChefsProps) => {
  return (
    <section className="featured-chefs" id="chefs">
      <div className="featured-container">
        <h2>أشهر الشيفات</h2>
        <div className="chefs-grid">
          {chefs.map((chef) => (
            <div key={chef.id} className="chef-card">
              <img
                className="chef-image"
                src={`https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop&crop=center`}
                alt={chef.name}
              />
              <div className="chef-info">
                <h3 className="chef-name">{chef.name}</h3>
                <p className="chef-area">{chef.area}</p>
                <div className="chef-rating">
                  <span className="rating-stars">
                    {'★'.repeat(Math.floor(chef.rating))}
                    {'☆'.repeat(5 - Math.floor(chef.rating))}
                  </span>
                  <span>{chef.rating}</span>
                </div>
                <p className="chef-delivery">⏱ {chef.deliveryTime}</p>
                <p className="chef-price">📍 من {chef.startingPrice} جنيه</p>
                <p className="chef-signature">✨ طبق مميز: {chef.signatureDish}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturedChefs