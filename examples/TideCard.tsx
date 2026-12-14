import { formatReading, type TideReading } from './tides';

export function TideCard({ reading }: { reading: TideReading }) {
  const { stage } = reading;
  return (
    <article className="tide-card" data-stage={stage}>
      <h2>Tide report</h2>
      <output aria-live="polite">{formatReading(reading)}</output>
    </article>
  );
}
