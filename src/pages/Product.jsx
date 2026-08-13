import React, { useContext } from 'react'
import { useParams } from 'react-router-dom'
import CartContext from '../context/CartContext'
import PRODUCTS from '../data/products'
import Reviews from '../components/Reviews'

export default function Product() {
  const { id } = useParams()
  const { addToCart } = useContext(CartContext)

  const product = PRODUCTS.find((p) => String(p.id) === String(id))
  if (!product) return <div className="container py-4">Product not found</div>

  return (
    <div className="container py-4">
      <div className="row">
        <div className="col-md-6">
          <img src={product.image} alt={product.name} className="img-fluid" loading="lazy" />
        </div>
        <div className="col-md-6">
          <h1>{product.name}</h1>
          <p className="lead">${product.price.toFixed(2)}</p>
          <p>Category: {product.category}</p>
          <p>Rating: {product.rating}</p>
          <button className="btn btn-primary" onClick={() => addToCart(product, 1)}>Add to cart</button>
        </div>
      </div>

      <div className="mt-4">
        <Reviews productId={product.id} />
      </div>
    </div>
  )
}
