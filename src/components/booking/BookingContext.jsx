import { createContext, useCallback, useContext, useMemo, useState } from 'react'

/* One shared switch for the enquiry sheet, so every "Book Your Room"
   on the page — header, suites, the closing invitation — opens the
   same form instead of navigating away. */
const BookingCtx = createContext({ open: false, openBooking: () => {}, closeBooking: () => {} })

export function BookingProvider({ children }) {
  const [open, setOpen] = useState(false)
  const [source, setSource] = useState(null)

  const openBooking = useCallback((from) => {
    setSource(from || null)
    setOpen(true)
  }, [])
  const closeBooking = useCallback(() => setOpen(false), [])

  const value = useMemo(
    () => ({ open, source, openBooking, closeBooking }),
    [open, source, openBooking, closeBooking]
  )
  return <BookingCtx.Provider value={value}>{children}</BookingCtx.Provider>
}

export const useBooking = () => useContext(BookingCtx)
