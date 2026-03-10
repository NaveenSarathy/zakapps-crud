const CATEGORY_OPTIONS = ['Men', 'Women', 'Electronics', 'Accessories']

function ProductForm({
  title,
  submitLabel,
  formData,
  onChange,
  onSubmit,
  disabled = false,
  secondaryAction = null,
}) {
  const updateField = (key, value) => {
    onChange((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <form className="form-panel" onSubmit={onSubmit}>
      <h3 className="form-title">{title}</h3>

      <label className="field-label" htmlFor={`${submitLabel}-title`}>
        Title
      </label>
      <input
        id={`${submitLabel}-title`}
        className="field-input"
        placeholder="Enter title"
        value={formData.title}
        disabled={disabled}
        required
        onChange={(event) => updateField('title', event.target.value)}
      />

      <label className="field-label" htmlFor={`${submitLabel}-price`}>
        Price
      </label>
      <input
        id={`${submitLabel}-price`}
        className="field-input"
        type="number"
        min="1"
        placeholder="Enter price"
        value={formData.price}
        disabled={disabled}
        required
        onChange={(event) => updateField('price', event.target.value)}
      />

      <label className="field-label" htmlFor={`${submitLabel}-image`}>
        Image URL
      </label>
      <input
        id={`${submitLabel}-image`}
        className="field-input"
        placeholder="Image URL"
        value={formData.image}
        disabled={disabled}
        required
        onChange={(event) => updateField('image', event.target.value)}
      />

      <label className="field-label" htmlFor={`${submitLabel}-category`}>
        Category
      </label>
      <select
        id={`${submitLabel}-category`}
        className="field-input"
        value={formData.category}
        disabled={disabled}
        required
        onChange={(event) => updateField('category', event.target.value)}
      >
        <option value="">Select category</option>
        {CATEGORY_OPTIONS.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      <label className="field-label" htmlFor={`${submitLabel}-description`}>
        Description
      </label>
      <textarea
        id={`${submitLabel}-description`}
        className="field-input textarea"
        placeholder="Enter description"
        value={formData.description}
        disabled={disabled}
        required
        onChange={(event) => updateField('description', event.target.value)}
      />

      <button type="submit" className="btn success" disabled={disabled}>
        {submitLabel}
      </button>

      {secondaryAction && (
        <button
          type="button"
          className="btn danger"
          disabled={disabled}
          onClick={secondaryAction.onClick}
        >
          {secondaryAction.label}
        </button>
      )}
    </form>
  )
}

export default ProductForm
