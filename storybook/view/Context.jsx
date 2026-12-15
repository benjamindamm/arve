import { createContext, useContext } from 'react'
export const HandbookContext = createContext(null)
export const useHandbook = () => useContext(HandbookContext)
