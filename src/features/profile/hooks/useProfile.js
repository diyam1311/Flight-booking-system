import { useEffect, useState } from 'react'
import { getProfile, saveProfile } from '../services/profileService'
import { maskGovId, validateProfile } from '../utils/profileRules'

const toForm = (profile) => ({ fullName: profile.fullName, dob: profile.dob, homeCity: profile.homeCity, govId: maskGovId(profile.govIdLast4), savedPayments: profile.savedPayments ?? [] })

// Everything the Profile page needs: the saved profile, the form the user is typing in, and Save.
//   profile : what is saved (null while loading)         form    : { dob, homeCity, govId } being edited
//   errors  : { govId: 'message' }                        status  : 'idle' | 'saving' | 'saved' | 'failed'
export function useProfile(user, onUserUpdate) {
  const [profile, setProfile] = useState(null)
  const [form, setForm] = useState(null)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  useEffect(() => {
    let ignore = false
    getProfile(user).then((loaded) => {
      if (ignore) return
      setProfile(loaded)
      setForm(toForm(loaded))
    })
    return () => { ignore = true }
  }, [user])

  // setField('homeCity', 'BOM')
  const setField = (name, value) => {
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
    setStatus('idle')
  }

  const save = async () => {
    const masked = maskGovId(profile.govIdLast4)
    const found = validateProfile(form, masked)
    setErrors(found)
    if (Object.keys(found).length) return
    setStatus('saving')
    try {
      const updated = await saveProfile(user, {
        fullName: form.fullName,
        dob: form.dob,
        homeCity: form.homeCity,
        savedPayments: form.savedPayments,
        govId: form.govId === masked ? undefined : form.govId, // only send the ID when it was changed
      })
      setProfile(updated)
      setForm(toForm(updated)) // show what was really saved
      if (updated.fullName !== user.name) onUserUpdate?.({ name: updated.fullName })
      setStatus('saved')
    } catch {
      setStatus('failed')
    }
  }

  return { profile, form, errors, status, setField, save }
}
