import { categories } from '../../constants'
import './ChipList.css'

interface ChipsListProps {
  category: string
  onChange: (category: string) => void
}

const ChipsList = (props: ChipsListProps) => {
  const { category, onChange } = props

  return (
    <div className="chips" role="group" aria-label="Жанр">
      <button
        type="button"
        className="chip"
        aria-pressed={category === 'all'}
        onClick={() => onChange('all')}
      >
        Усі
      </button>
      {categories.map((item) => {
        const isActive = item.value === category

        return (
          <button
            key={item.value}
            type="button"
            className="chip"
            aria-pressed={isActive}
            onClick={() => onChange(item.value)}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}

export default ChipsList
