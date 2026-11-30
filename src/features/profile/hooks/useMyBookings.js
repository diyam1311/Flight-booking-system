import { useEffect, useState } from 'react'
import { getBookings } from '@/features/ticket/services/ticketService'
import { groupBookings } from '../utils/bookingGroups'

// The bookings of the logged-in user, sorted into { active, upcoming, history }.
export function useMyBookings(user) {
  const [groups, setGroups] = useState(null) // null = still loading

  useEffect(() => {
    let ignore = false // do not set state if the page was closed while loading
    getBookings(user)
      .then((bookings) => !ignore && setGroups(groupBookings(bookings)))
      .catch(() => !ignore && setGroups({ active: [], upcoming: [], history: [] })) // BACKEND: show an error message here
    return () => { ignore = true }
  }, [user])

  return { groups, loading: groups === null }
}
