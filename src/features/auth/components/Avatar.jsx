import { getFirstName } from '../utils/userName'

// Round avatar. Shows user.avatar (image URL) if you add one later, otherwise the first letter.
// size = width and height in px (navbar 40, profile menu 44, profile page 60 ...)
export default function Avatar({ user, size = 36 }) {
  const box = { width: size, height: size }
  if (user.avatar) return <img src={user.avatar} alt="" style={box} className="shrink-0 rounded-full object-cover" />
  return (
    <span
      style={{ ...box, fontSize: size * 0.4 }}
      className="grid shrink-0 place-items-center rounded-full bg-amber-300 font-bold text-slate-900"
    >
      {getFirstName(user).charAt(0)}
    </span>
  )
}
