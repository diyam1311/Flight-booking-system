import { useEffect, useState } from 'react'
import { getActiveBookingCount } from '../services/profileService'

// How many bookings are still to fly. Shown as the "2 Active" badge in the Settings sidebar.
export function useActiveBookings(user) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let ignore = false // do not set state if the page was closed while loading
    getActiveBookingCount(user).then((total) => !ignore && setCount(total))
    return () => { ignore = true }
  }, [user])

  return count
}
