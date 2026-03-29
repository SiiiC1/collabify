import { createContext, useContext, useState } from 'react'

// Which modal panels exist:
// 'creator-login' | 'creator-signup' | 'brand-login' | 'brand-signup' | null

const ModalContext = createContext(null)

export function ModalProvider({ children }) {
  const [activeModal, setActiveModal] = useState(null)

  const openModal  = (type) => setActiveModal(type)
  const closeModal = ()     => setActiveModal(null)

  return (
    <ModalContext.Provider value={{ activeModal, openModal, closeModal }}>
      {children}
    </ModalContext.Provider>
  )
}

// Custom hook so any component can open / close modals with one line
export function useModal() {
  return useContext(ModalContext)
}
