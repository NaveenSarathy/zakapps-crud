import { useEffect, useMemo, useState } from 'react'
import Navbar from './components/Navbar'
import FiltersBar from './components/FiltersBar'
import ProductCard from './components/ProductCard'
import Pagination from './components/Pagination'
import ProductForm from './components/ProductForm'
import {
  createProduct,
  deleteProductById,
  getProducts,
  updateProductById,
} from './services/productApi'

const EMPTY_FORM = {
  title: '',
  price: '',
  category: '',
  description: '',
  image: '',
}

const PAGE_SIZE = 4

function App() {
  const [activeTab, setActiveTab] = useState('products')
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All Categories')
  const [sortOrder, setSortOrder] = useState('price-all')
  const [currentPage, setCurrentPage] = useState(1)
  const [addForm, setAddForm] = useState(EMPTY_FORM)
  const [editingProduct, setEditingProduct] = useState(null)
  const [editForm, setEditForm] = useState(EMPTY_FORM)

  const loadProducts = async () => {
    setLoading(true)
    setError('')
    try {
      const data = await getProducts()
      setProducts(data)
      if (data.length === 0) {
        setEditingProduct(null)
        setEditForm(EMPTY_FORM)
      }
    } catch {
      setError('Unable to fetch products. Please check JSON Server.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadProducts()
  }, [])

  const categories = useMemo(() => {
    const unique = new Set(products.map((item) => item.category).filter(Boolean))
    return ['All Categories', ...unique]
  }, [products])

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase()
    let list = [...products]

    if (normalizedSearch) {
      list = list.filter((item) =>
        item.title.toLowerCase().includes(normalizedSearch),
      )
    }

    if (selectedCategory !== 'All Categories') {
      list = list.filter((item) => item.category === selectedCategory)
    }

    if (sortOrder === 'price-low-high') {
      list.sort((a, b) => Number(a.price) - Number(b.price))
    } else if (sortOrder === 'price-high-low') {
      list.sort((a, b) => Number(b.price) - Number(a.price))
    } else if (sortOrder === 'title-a-z') {
      list.sort((a, b) => a.title.localeCompare(b.title))
    }

    return list
  }, [products, searchTerm, selectedCategory, sortOrder])

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE))
  const startIndex = (currentPage - 1) * PAGE_SIZE
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + PAGE_SIZE)

  useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm, selectedCategory, sortOrder])

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages)
    }
  }, [currentPage, totalPages])

  const onDelete = async (id) => {
    try {
      await deleteProductById(id)
      const nextProducts = products.filter((item) => item.id !== id)
      setProducts(nextProducts)

      if (editingProduct?.id === id) {
        setEditingProduct(null)
        setEditForm(EMPTY_FORM)
      }
    } catch {
      setError('Failed to delete product.')
    }
  }

  const onEditFromCard = (product) => {
    setActiveTab('admin')
    setEditingProduct(product)
    setEditForm({
      title: product.title,
      price: String(product.price),
      category: product.category,
      description: product.description,
      image: product.image,
    })
  }

  const handleAdd = async (event) => {
    event.preventDefault()

    const payload = {
      ...addForm,
      price: Number(addForm.price),
    }

    try {
      const created = await createProduct(payload)
      setProducts((prev) => [created, ...prev])
      setAddForm(EMPTY_FORM)
      setError('')
    } catch {
      setError('Failed to add product.')
    }
  }

  const handleUpdate = async (event) => {
    event.preventDefault()
    if (!editingProduct) return

    const payload = {
      ...editForm,
      price: Number(editForm.price),
      id: editingProduct.id,
    }

    try {
      const updated = await updateProductById(editingProduct.id, payload)
      const nextProducts = products.map((item) =>
        item.id === updated.id ? updated : item,
      )
      setProducts(nextProducts)
      setEditingProduct(updated)
      setError('')
    } catch {
      setError('Failed to update product.')
    }
  }

  const handleDeleteFromAdmin = async () => {
    if (!editingProduct) return
    await onDelete(editingProduct.id)
  }

  return (
    <div className="app-shell">
      <section className="page-section">
        <h1 className="page-title">Recast Listing Page</h1>
        <div className="panel">
          <Navbar activeTab={activeTab} onTabChange={setActiveTab} />

          {activeTab === 'products' && (
            <div className="panel-content">
              <FiltersBar
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                categories={categories}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                sortOrder={sortOrder}
                onSortChange={setSortOrder}
              />

              {loading && <p className="status-text">Loading products...</p>}
              {error && <p className="status-text error">{error}</p>}

              {!loading && !error && (
                <>
                  <div className="products-grid">
                    {paginatedProducts.length > 0 ? (
                      paginatedProducts.map((product) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          onEdit={onEditFromCard}
                          onDelete={onDelete}
                        />
                      ))
                    ) : (
                      <p className="status-text">No products match your filters.</p>
                    )}
                  </div>
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                  />
                </>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="page-section">
        <h2 className="page-title">Admin Dashboard</h2>
        <div className="panel">
          <Navbar activeTab={activeTab} onTabChange={setActiveTab} />

          {activeTab === 'admin' && (
            <div className="panel-content admin-grid">
              <ProductForm
                title="Add New Product"
                submitLabel="Save Product"
                formData={addForm}
                onChange={setAddForm}
                onSubmit={handleAdd}
              />

              <ProductForm
                title={
                  editingProduct
                    ? `Edit Product: ${editingProduct.title}`
                    : 'Edit Product'
                }
                submitLabel="Update Product"
                formData={editForm}
                onChange={setEditForm}
                onSubmit={handleUpdate}
                disabled={!editingProduct}
                secondaryAction={{
                  label: 'Delete Product',
                  onClick: handleDeleteFromAdmin,
                }}
              />
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default App
