import { useState } from 'react'

interface HeroProps {
  onSearch: (query: string) => void
}

const Hero = ({ onSearch }: HeroProps) => {
  const [searchValue, setSearchValue] = useState('')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // The search is already handled by the onChange event
  }

  return (
    <section className="hero" id="home">
      <h1>أفضل وجبات منزلية طازجة</h1>
      <p>اطلب من أشهر الشيفات في منطقتك واستمتع بأشهى الأطباق</p>
      
      <form onSubmit={handleSearch} className="search-box">
        <svg 
          className="search-icon" 
          width="24" 
          height="24" 
          viewBox="0 0 24 24" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            d="M21 21L15 15M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />
        </svg>
        <input
          type="text"
          className="search-input"
          placeholder="ابحث عن طبق أو شيف..."
          value={searchValue}
          onChange={(e) => {
            setSearchValue(e.target.value)
            onSearch(e.target.value)
          }}
        />
      </form>
    </section>
  )
}

export default Hero