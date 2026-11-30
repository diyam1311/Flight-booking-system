import { useState } from 'react'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { UserPlus } from 'lucide-react'
import AddTravellerModal from '../components/AddTravellerModal'
import ConfirmRemoveModal from '../components/ConfirmRemoveModal'
import TravellerRow from '../components/TravellerRow'
import { useTravellers } from '../hooks/useTravellers'

// "Add Traveller" page: /profile/travellers. The Settings sidebar comes from SettingsLayout.
// The list is the same one the booking page offers as "Saved travellers" (see services/travellerService.js).
export default function TravellersPage() {
  const { user } = useAuth()
  const { travellers, selectedId, select, add, remove } = useTravellers(user)
  const [adding, setAdding] = useState(false)        // is the "Add Passenger" popup open?
  const [removing, setRemoving] = useState(null)     // the passenger waiting for "Yes, Remove"
  const [removeBusy, setRemoveBusy] = useState(false)

  const handleSave = async (traveller) => {
    await add(traveller) // throws when the passenger already exists: the popup shows that message
    setAdding(false)
  }

  const confirmRemove = async () => {
    setRemoveBusy(true)
    try {
      await remove(removing.id)
    } finally {
      setRemoveBusy(false)
      setRemoving(null)
    }
  }

  return (
    <section aria-labelledby="saved-title" className="lg:ml-10 lg:max-w-[810px]">
      <h1 id="saved-title" className="text-lg font-bold leading-7 text-slate-900">Saved Passenger</h1>
      <p className="text-[11px] leading-4 text-slate-400">Choose from your saved passenger details</p>

      {travellers === null ? (
        <div className="mt-9 h-[78px]" aria-busy="true" /> // while the list loads
      ) : (
        <div className="mt-9 flex flex-col gap-4">
          {travellers.length > 0 && (
            <ul role="radiogroup" aria-label="Saved passengers" className="flex flex-col gap-4">
              {travellers.map((traveller) => (
                <TravellerRow
                  key={traveller.id}
                  traveller={traveller}
                  selected={traveller.id === selectedId}
                  onSelect={() => select(traveller.id)}
                  onRemove={() => setRemoving(traveller)}
                />
              ))}
            </ul>
          )}
          <AddTravellerCard onClick={() => setAdding(true)} />
        </div>
      )}

      {adding && <AddTravellerModal onSave={handleSave} onClose={() => setAdding(false)} />}
      {removing && (
        <ConfirmRemoveModal name={`${removing.first} ${removing.last}`} busy={removeBusy} onConfirm={confirmRemove} onClose={() => setRemoving(null)} />
      )}
    </section>
  )
}

// The big "Add New Passenger" card under the list (Figma: 163 high). Click opens the popup.
function AddTravellerCard({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex min-h-[163px] w-full flex-col items-center justify-center gap-2.5 rounded-[10px] bg-white px-6 py-[21px] text-center shadow-[0_0_2px_rgba(234,88,12,0.25)] transition hover:shadow-[0_0_8px_rgba(234,88,12,0.3)]"
    >
      <span className="grid h-[60px] w-[60px] place-items-center rounded-full border border-orange-300 text-brand">
        <UserPlus size={26} />
      </span>
      <span className="text-lg font-bold leading-6 text-slate-900">Add New Passenger</span>
      <span className="max-w-[236px] text-[11px] leading-4 text-slate-400">Save passenger details for faster bookings</span>
    </button>
  )
}
