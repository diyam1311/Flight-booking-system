import { useEffect, useState } from 'react'
import { addTraveller, getTravellers, removeTraveller, setDefaultTraveller } from '../services/travellerService'

// Everything the "Add Travellers" page needs.
//   travellers : the saved list (null while loading)     selectedId : the passenger with the filled radio button
//   select(id) / add(traveller) / remove(id)
export function useTravellers(user) {
  const [travellers, setTravellers] = useState(null)
  const [defaultId, setDefaultId] = useState(null)

  useEffect(() => {
    let ignore = false
    getTravellers(user).then((loaded) => {
      if (ignore) return
      setTravellers(loaded.travellers)
      setDefaultId(loaded.defaultId)
    })
    return () => { ignore = true }
  }, [user])

  // If nobody was chosen yet (or the chosen one was removed) the first passenger counts as chosen.
  const selectedId = travellers?.some((t) => t.id === defaultId) ? defaultId : travellers?.[0]?.id ?? null

  const select = async (id) => {
    setDefaultId(id)
    await setDefaultTraveller(user, id)
  }

  // Errors (for example 'duplicate') are passed on to the popup, which shows them.
  const add = async (traveller) => setTravellers(await addTraveller(user, traveller))

  const remove = async (id) => setTravellers(await removeTraveller(user, id))

  return { travellers, selectedId, select, add, remove }
}
