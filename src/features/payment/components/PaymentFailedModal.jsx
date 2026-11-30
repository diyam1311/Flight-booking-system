import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { CircleAlert, RotateCw, X } from 'lucide-react'
import { PATHS } from '@/config/paths'

const DEFAULT_MESSAGE = 'Please check your payment details or try another payment method.'

// "Payment failed" popup (Figma: 530 wide, radius 16, padding 40, 1px border).
// PaymentPage opens it ONLY when the payment was not received (see services/paymentService.js).
//   message : the reason from the backend (the red box). A default text is used when it is empty.
//   onRetry() : "Try Again"      onChooseAnother() : "Choose another payment method"      onClose() : X, Escape, click outside
export default function PaymentFailedModal({ message, onRetry, onChooseAnother, onClose }) {
  // the page behind the popup does not scroll, Escape closes it
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex overflow-y-auto bg-slate-900/60 p-4" onClick={onClose}>
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="payment-failed-title"
        aria-describedby="payment-failed-text"
        onClick={(e) => e.stopPropagation()}
        className="relative m-auto w-[530px] max-w-full rounded-2xl border border-[#E2E8F0] bg-white p-6 text-center shadow-2xl sm:p-10"
      >
        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-[18px] top-[18px] grid h-8 w-8 place-items-center rounded-full text-slate-500 hover:bg-slate-100 sm:right-[26px] sm:top-[25px]">
          <X size={16} aria-hidden="true" />
        </button>

        {/* red badge. The Figma picture was empty, so this is a simple round warning */}
        <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-red-50">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-red-100 text-red-600">
            <X size={28} strokeWidth={2.5} aria-hidden="true" />
          </span>
        </span>

        <h2 id="payment-failed-title" className="mt-4 pb-2.5 text-[28px] font-bold leading-9 text-slate-900">Payment failed</h2>
        <p id="payment-failed-text" className="mx-auto max-w-[384px] text-[13px] leading-[23px] text-slate-500">
          We couldn&apos;t complete your payment.
          <br />
          No amount has been confirmed for this booking.
        </p>

        <div role="alert" className="mt-0.5 flex items-start gap-3 rounded-lg border border-[#FEE2E2] bg-[#FEF2F2] p-4 text-left">
          <CircleAlert size={16} className="mt-0.5 shrink-0 text-red-600" aria-hidden="true" />
          <p className="text-[13px] leading-5 text-red-600">{message || DEFAULT_MESSAGE}</p>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          <button type="button" onClick={onRetry} autoFocus className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-navy text-[13px] font-semibold text-white shadow-sm transition hover:bg-navy/90">
            <RotateCw size={14} aria-hidden="true" /> Try Again
          </button>
          <button type="button" onClick={onChooseAnother} className="h-11 w-full rounded-xl text-[13px] font-semibold text-navy hover:bg-slate-50">
            Choose another payment method
          </button>
        </div>

        <hr className="mt-10 border-[#F1F5F9]" />
        <p className="mt-7 text-[11px] leading-4 text-slate-500">
          If money was deducted, it may be automatically refunded by your bank. Check your bank statement before retrying.
        </p>
        <p className="pt-4 text-[11px] leading-[26px] text-slate-600">
          Need assistance?{' '}
          {/* opens in a new tab, so the payment page (and what was typed) stays here */}
          <Link to={PATHS.help} target="_blank" rel="noreferrer" className="font-semibold text-navy underline">Contact our help support</Link>
        </p>
      </div>
    </div>
  )
}
