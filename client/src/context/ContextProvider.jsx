import { createContext, useContext, useState } from 'react'

const Context = createContext()

export function ContextProvider({ children }) {
  const [user, setUser] = useState(null)
  const [cartCount, setCartCount] = useState(0)

  const value = {
    user,
    setUser,
    cartCount,
    setCartCount,
  }

  return <Context.Provider value={value}>{children}</Context.Provider>
}

export function useGlobalContext() {
  return useContext(Context)
}

export default ContextProvider
