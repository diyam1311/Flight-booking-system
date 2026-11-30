import { useEffect, useState } from 'react'
import { DEFAULT_PREFERENCES } from '../data/preferenceOptions'
import { getPreferences, savePreferences } from '../services/preferenceService'

// Everything the "My Preference" page needs.
//   form    : the choices on screen (null while loading)      dirty  : true when something differs from what is saved
//   status  : 'idle' | 'saving' | 'saved' | 'failed'
//   set(name, value) : change one choice      save() : "Save Preferences"      cancel() : go back to what is saved
export function usePreferences(user) {
  const [saved, setSaved] = useState(null)
  const [form, setForm] = useState(null)
  const [status, setStatus] = useState('idle')

  useEffect(() => {
    let ignore = false // do not set state if the page was closed while loading
    getPreferences(user).then((loaded) => {
      if (ignore) return
      setSaved(loaded)
      setForm(loaded)
    })
    return () => { ignore = true }
  }, [user])

  const dirty = Boolean(saved && form) && Object.keys(DEFAULT_PREFERENCES).some((key) => saved[key] !== form[key])

  const set = (name, value) => {
    setForm((current) => ({ ...current, [name]: value }))
    setStatus('idle')
  }

  const save = async () => {
    setStatus('saving')
    try {
      const updated = await savePreferences(user, form)
      setSaved(updated)
      setForm(updated)
      setStatus('saved')
    } catch {
      setStatus('failed')
    }
  }

  const cancel = () => {
    setForm(saved)
    setStatus('idle')
  }

  return { form, dirty, status, set, save, cancel }
}
