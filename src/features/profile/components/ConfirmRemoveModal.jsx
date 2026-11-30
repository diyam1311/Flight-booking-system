import { useEffect } from 'react'

// "Are you sure?" popup before a saved passenger is removed (same look as the cancel-booking popup).
//   name : who is removed      onConfirm() : yes      onClose() : keep      busy : waiting for the backend
export default function ConfirmRemoveModal({ name, onConfirm, onClose, busy }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby="remove-title" onClick={(e) => e.stopPropagation()} className="w-full max-w-[400px] rounded-2xl bg-white p-6 shadow-xl">
        <h2 id="remove-title" className="text-xl font-bold">Remove {name}?</h2>
        <p className="mt-2 text-sm text-slate-600">This passenger will be removed from your saved passengers. Your existing bookings are not affected.</p>
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button type="button" onClick={onClose} disabled={busy} className="h-10 rounded-lg border border-slate-200 px-5 text-sm font-semibold hover:bg-slate-50">Keep Passenger</button>
          <button type="button" onClick={onConfirm} disabled={busy} className="h-10 rounded-lg bg-[#E00000] px-5 text-sm font-semibold text-white hover:brightness-110 disabled:opacity-70">{busy ? 'Removing…' : 'Yes, Remove'}</button>
        </div>
      </div>
    </div>
  )
}
