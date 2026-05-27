import React, { useState, useContext, createContext } from 'react'

export const CartContext = createContext()

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart debe usarse dentro de un CartProvider')
  }
  return context
}

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([])

  const addToCart = (product, quantity) => {
    const itemInCart = cart.find(item => item.id === product.id)
    if (itemInCart) {
      const updatedCart = cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      )
      setCart(updatedCart)
    } else {
      setCart(prev => [...prev, { ...product, quantity }])
    }
  }

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id))
  }

  const modifyQuantity = (id, change) => {
    setCart(prev =>
      prev
        .map(item => item.id === id ? { ...item, quantity: item.quantity + change } : item)
        .filter(item => item.quantity > 0)
    )
  }

  const clearCart = () => setCart([])

  const getCartQuantity = () =>
    cart.reduce((acc, item) => acc + item.quantity, 0)

  const getCartTotal = () =>
    cart.reduce((acc, item) => acc + item.precio * item.quantity, 0)

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      modifyQuantity,
      clearCart,
      getCartQuantity,
      getCartTotal
    }}>
      {children}
    </CartContext.Provider>
  )
}
