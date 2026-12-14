export default function StationBadge({ name, online = true }) {
  return <strong aria-label={`${name} station`} data-online={online}>{name}</strong>;
}
