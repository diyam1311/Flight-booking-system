import { startTransition, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { PATHS } from '@/config/paths'
import { getPriceBreakdown } from '@/features/payment/utils/pricing'
import { getSavedTravellers, saveTravellers } from '../services/bookingService'
import { CheckoutSignInRequired, getCheckoutPassengerDetails, reviewCheckout, saveCheckoutPassengerDetails } from '../services/checkoutService'
import useTravellerForm from './useTravellerForm'

export default function useTravellerCheckout(booking) {
  const { flight } = booking
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const form = useTravellerForm(booking)
  const { passengers, contact, restoreDetails } = form

  const [saved, setSaved] = useState([]) // saved travellers of this user
  const [submitting, setSubmitting] = useState(false)
  const [submissionError, setSubmissionError] = useState('')
  const [requiresLogin, setRequiresLogin] = useState(false)
  useEffect(() => {
    if (!requiresLogin && user.accessToken) return
    const state = { ...booking, passengers, contact, summaryOpen: false, resumeFor: user.id ?? user.email }
    startTransition(() => {
      logout()
      navigate(PATHS.login, { replace: true, state: { from: { pathname: PATHS.travellerDetails, state } } })
    })
  }, [requiresLogin, user, booking, passengers, contact, navigate, logout])
  const setSummaryOpen = (summaryOpen) => navigate(PATHS.travellerDetails, {
    replace: true,
    state: { ...booking, passengers, contact, summaryOpen },
  })

  useEffect(() => {
    if (booking.passengers || !flight.offerId || !user?.accessToken) return
    const controller = new AbortController()
    getCheckoutPassengerDetails({ offerId: flight.offerId, accessToken: user.accessToken, signal: controller.signal })
      .then((details) => { if (!controller.signal.aborted) restoreDetails(details) })
      .catch((error) => {
        if (controller.signal.aborted) return
        if (error instanceof CheckoutSignInRequired) setRequiresLogin(true)
        else setSubmissionError(error.message)
      })
    return () => controller.abort()
  }, [booking.passengers, flight.offerId, user?.accessToken, restoreDetails])

  useEffect(() => {
    let stopped = false // so we do nothing if the user already left this page
    getSavedTravellers(user).then((list) => { if (!stopped) setSaved(list) })
    return () => { stopped = true }
  }, [user])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.validate()) {
      setTimeout(() => document.querySelector('[aria-invalid="true"]')?.focus(), 0)
      return
    }

    setSubmitting(true)
    setSubmissionError('')
    try {
      await saveCheckoutPassengerDetails({
        offerId: flight.offerId,
        passengers,
        contact,
        accessToken: user.accessToken,
      })
      await reviewCheckout({
        offerId: flight.offerId,
        amount: getPriceBreakdown(flight, passengers.length).fare,
        accessToken: user.accessToken,
      })
      // remember the passengers whose "Save this traveller" box is ticked (with the email + mobile of this booking)
      setSaved(await saveTravellers(user, passengers.filter((p) => p.save), contact))
      setSummaryOpen(true)
    } catch (error) {
      if (error instanceof CheckoutSignInRequired) setRequiresLogin(true)
      else setSubmissionError(error.message || 'Could not save passenger details. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  // "Proceed to Payment": open the payment page (step 3) and send it this booking
  const proceedToPayment = () => navigate(PATHS.payment, { state: { ...booking, passengers, contact, summaryOpen: false } })

  return { form, saved, submitting, submissionError, handleSubmit, setSummaryOpen, proceedToPayment }
}
