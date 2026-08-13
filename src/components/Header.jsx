import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { sanitizePath, sanitizeNavigate } from '../utils/routerSafe'
import CartContext from '../context/CartContext'
import WishlistContext from '../context/WishlistContext'
import CompareContext from '../context/CompareContext'
import SearchAutocomplete from './SearchAutocomplete'

export default function Header() {
  const { cart } = useContext(CartContext)
  const { items: wishlist } = useContext(WishlistContext)
  const { items: compare } = useContext(CompareContext)
  const navigate = sanitizeNavigate(useNavigate())

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <div className="container">
        <Link className="navbar-brand" to={sanitizePath('/')}>E-Shop</Link>

        <div className="d-flex align-items-center">
          <SearchAutocomplete />
          <Link className="btn btn-link" to={sanitizePath('/compare')}>Compare ({compare.length})</Link>
          <Link className="btn btn-link" to={sanitizePath('/wishlist')}>Wishlist ({wishlist.length})</Link>
          <Link className="btn btn-primary ms-2" to={sanitizePath('/cart')}>Cart ({cart.length})</Link>
        </div>
      </div>
    </nav>
  )
}
