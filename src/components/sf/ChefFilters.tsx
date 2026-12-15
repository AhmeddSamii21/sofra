interface ChefFiltersProps {
  areas: string[]
  selectedArea: string
  onSelectArea: (area: string) => void
  sortBy: string
  onSelectSort: (sort: string) => void
  count: number
}

const sortOptions = [
  { value: 'rating', label: 'الأعلى تقييماً' },
  { value: 'fastest', label: 'الأسرع' },
  { value: 'cheapest', label: 'الأوفر' },
]

const ChefFilters = ({ areas, selectedArea, onSelectArea, sortBy, onSelectSort, count }: ChefFiltersProps) => (
  <section className="sf-bar" aria-label="الفلاتر">
    <div className="sf-areas" role="group" aria-label="المنطقة">
      {areas.map((area) => (
        <button
          key={area}
          type="button"
          className="sf-area"
          aria-pressed={selectedArea === area}
          onClick={() => onSelectArea(area)}
        >
          {area}
        </button>
      ))}
    </div>

    <div className="sf-sortrow">
      <div className="sf-seg" role="group" aria-label="الترتيب">
        {sortOptions.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={sortBy === option.value}
            onClick={() => onSelectSort(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
      <p className="sf-count" aria-live="polite"><b className="sf-num">{count}</b> شيف</p>
    </div>
  </section>
)

export default ChefFilters
