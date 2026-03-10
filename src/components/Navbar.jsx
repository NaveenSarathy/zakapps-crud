function Navbar({ activeTab, onTabChange }) {
  return (
    <header className="topbar">
      <h3 className="brand">React Store</h3>
      <nav className="tabs">
        <button
          type="button"
          className={activeTab === 'products' ? 'tab active' : 'tab'}
          onClick={() => onTabChange('products')}
        >
          Products
        </button>
        <button
          type="button"
          className={activeTab === 'admin' ? 'tab active' : 'tab'}
          onClick={() => onTabChange('admin')}
        >
          Admin
        </button>
      </nav>
    </header>
  )
}

export default Navbar
