import { useRef, useState } from 'react'

// The state both the Login and Signup forms need: values, messages, loading.
//   initialValues : starting values, e.g. { email: '', password: '' }  (a checkbox starts as false)
//   validate(form): returns { fieldName: 'message' }  (empty object = all good)
//   onSubmit(form): the real work (log in / sign up). If it throws, the message is shown to the user.
// Every input must have a "name" that matches a key of initialValues.
export default function useAuthForm({ initialValues, validate, onSubmit, readValues }) {
  const [form, setForm] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [loading, setLoading] = useState(false)
  const pending = useRef(false)

  // one handler for every input: uses the input's "name" to know which field changed
  const handleChange = (e) => {
    const { name, type, value, checked } = e.target
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (pending.current) return
    const values = readValues ? readValues(e.currentTarget) : form
    setServerError('')
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    pending.current = true
    setLoading(true)
    try {
      await onSubmit(values)
      // success: GuestRoute sees you are logged in and sends you on (to the page you wanted, or home)
    } catch (err) {
      setServerError(err.message)
    } finally {
      pending.current = false
      setLoading(false)
    }
  }

  return { form, errors, serverError, loading, handleChange, handleSubmit }
}
