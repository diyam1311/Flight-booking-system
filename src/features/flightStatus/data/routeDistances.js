// Where the airports are, so the "Travel Route" card can show the distance. Add a line when a new city is added.
// DEMO DATA: BACKEND: the flight status API can send the distance (distanceKm) and this file can go.
const AIRPORTS = {
  DEL: [28.5562, 77.1],
  BOM: [19.0896, 72.8656],
  BLR: [13.1986, 77.7066],
  HYD: [17.2403, 78.4294],
  CCU: [22.6547, 88.4467],
  GOI: [15.3808, 73.8314],
}

const toRadians = (degrees) => (degrees * Math.PI) / 180

// Straight-line distance between two airport codes in km, or null when one of them is not listed.
export function distanceKm(fromCode, toCode) {
  const from = AIRPORTS[fromCode]
  const to = AIRPORTS[toCode]
  if (!from || !to) return null
  const [lat1, lon1] = from.map(toRadians)
  const [lat2, lon2] = to.map(toRadians)
  const a = Math.sin((lat2 - lat1) / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin((lon2 - lon1) / 2) ** 2
  return Math.round(2 * 6371 * Math.asin(Math.sqrt(a)))
}
