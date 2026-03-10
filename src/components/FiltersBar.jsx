function FiltersBar({
  searchTerm,
  onSearchChange,
  categories,
  selectedCategory,
  onCategoryChange,
  sortOrder,
  onSortChange,
}) {
  return (
    <div className="filter-row">
      <input
        className="filter-input search"
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
      />

      <select
        className="filter-input"
        value={selectedCategory}
        onChange={(event) => onCategoryChange(event.target.value)}
      >
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      <select
        className="filter-input"
        value={sortOrder}
        onChange={(event) => onSortChange(event.target.value)}
      >
        <option value="price-all">Price: All</option>
        <option value="price-low-high">Price: Low to High</option>
        <option value="price-high-low">Price: High to Low</option>
        <option value="title-a-z">Title: A-Z</option>
      </select>
    </div>
  )
}

export default FiltersBar
