import { useState } from 'react'
import { useSelector } from 'react-redux'
import { ControlledFilters } from '../../components/ControlledFilters/ControlledFilters.jsx'
import { ProductCard } from '../../components/ProductCard/ProductCard.jsx'
import { Button } from '../../components/Button/Button.jsx'
import { UncontrolledSubscribeForm } from '../../components/UncontrolledSubscribeForm/UncontrolledSubscribeForm.jsx'
import styles from './MenuPage.module.scss'

export const MenuPage = () => {
  const products = useSelector((state) => state.products.items)
  const isLoading = useSelector((state) => state.products.isLoading)
  const error = useSelector((state) => state.products.error)

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('default')
  const [onlySale, setOnlySale] = useState(false)

  const [visibleCount, setVisibleCount] = useState(4)

  const handleReset = () => {
    setSearch('')
    setCategory('all')
    setSort('default')
    setOnlySale(false)
    setVisibleCount(4)
  }

  const handleLoadMore = () => {
    setVisibleCount(visibleCount + 4)
  }

  if (isLoading) {
    return (
      <section className="container">
        <h1 className="page-title">Our Menu</h1>
        <p className="info">Loading...</p>
        <div className={styles.list}>
          {[1, 2, 3, 4].map((number) => {
            return <div key={number} className={styles.skeleton}></div>
          })}
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="container">
        <h1 className="page-title">Our Menu</h1>
        <p className="info">Error: {error}</p>
      </section>
    )
  }

  const visibleProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.trim().toLowerCase())
    const matchesCategory = category === 'all' || product.category === category
    const matchesSale = !onlySale || product.isDiscount

    return matchesSearch && matchesCategory && matchesSale
  })

  if (sort === 'price-asc') {
    visibleProducts.sort((a, b) => a.price - b.price)
  } else if (sort === 'price-desc') {
    visibleProducts.sort((a, b) => b.price - a.price)
  } else if (sort === 'name-asc') {
    visibleProducts.sort((a, b) => a.name.localeCompare(b.name))
  }

  return (
    <section className="container">
      <h1 className="page-title">Our Menu</h1>

      <ControlledFilters
        search={search}
        category={category}
        sort={sort}
        onlySale={onlySale}
        onSearchChange={setSearch}
        onCategoryChange={setCategory}
        onSortChange={setSort}
        onOnlySaleChange={setOnlySale}
        onReset={handleReset}
      />

      <p className="info">
        {visibleProducts.length > 0
          ? `Showing ${Math.min(visibleCount, visibleProducts.length)} of ${visibleProducts.length}`
          : 'Nothing found'}
      </p>

      <div className={styles.list}>
        {visibleProducts.slice(0, visibleCount).map((product) => {
          return (
            <ProductCard
              key={product.id}
              info={product}
            />
          )
        })}
      </div>

      {visibleProducts.length > visibleCount && (
        <div className={styles.more}>
          <Button text="Load More" onClick={handleLoadMore} />
        </div>
      )}

      <UncontrolledSubscribeForm />
    </section>
  )
}
