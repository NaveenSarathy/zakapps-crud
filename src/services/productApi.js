const BASE_URL = 'http://localhost:3001/products'

export async function getProducts() {
  const response = await fetch(BASE_URL)
  if (!response.ok) throw new Error('Request failed')
  return response.json()
}

export async function createProduct(product) {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product),
  })
  if (!response.ok) throw new Error('Request failed')
  return response.json()
}

export async function updateProductById(id, product) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product),
  })
  if (!response.ok) throw new Error('Request failed')
  return response.json()
}

export async function deleteProductById(id) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  })
  if (!response.ok) throw new Error('Request failed')
}
