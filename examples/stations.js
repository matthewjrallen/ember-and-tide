const stationPattern = /^(?<code>[a-z]{3})-(?<number>\d{2})$/i;

export function stationLink({ id, title = 'Unknown station' }) {
  const match = stationPattern.exec(id);
  return match ? `${title}\n/stations/${encodeURIComponent(id)}` : null;
}
