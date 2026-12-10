interface HeroProps {
  searchValue: string
  onSearch: (query: string) => void
}

const Hero = ({ searchValue, onSearch }: HeroProps) => {
  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
  }

  return (
    <section className="hero" id="home">
      <div className="bub bub1"></div>
      <div className="bub bub2"></div>
      <div className="bub bub3"></div>
      <h1>وجبات منزلية طازجة</h1>
      <p>أكل بيتي من شيفات في منطقتك، يوصلك سخن لحد البيت</p>
      
      <form onSubmit={handleSearch} className="search-box">
        <input
          type="text"
          className="search-input"
          placeholder="ابحث عن طبق أو شيف..."
          value={searchValue}
          onChange={(e) => {
            onSearch(e.target.value)
          }}
          aria-label="ابحث عن شيف أو طبق"
        />
        <button type="submit" className="search-button">بحث</button>
      </form>
    </section>
  )
}

export default Hero