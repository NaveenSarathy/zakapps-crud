function ProductCard({ product, onEdit, onDelete }) {
  return (
    <article className="product-card">
      <img src={product.image} alt={product.title} className="product-image" />
      <h4 className="product-title">{product.title}</h4>
      <p className="product-price">₹ {product.price}</p>
      <div className="product-actions">
        <button type="button" className="btn primary" onClick={() => onEdit(product)}>
          Edit
        </button>
        <button
          type="button"
          className="btn ghost"
          onClick={() => onDelete(product.id)}
        >
          Delete
        </button>
      </div>
    </article>
  )
}

export default ProductCard
