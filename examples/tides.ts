export type Stage = 'ebb' | 'flood';

export interface TideReading {
  readonly station: string;
  observedAt: Date;
  height: number;
  stage: Stage;
}

const STATION_ID = /^[a-z]{3}-\d{2}$/i;

/** Format a verified reading for the coastal journal. */
export function formatReading(reading: TideReading): string {
  const { station, height, stage } = reading;
  if (!STATION_ID.test(station)) {
    throw new Error(`Unknown tide station: "${station}"`);
  }

  const metres = new Intl.NumberFormat('en-GB', {
    style: 'unit',
    unit: 'meter',
    maximumFractionDigits: 2,
  });

  return `${station.toUpperCase()} · ${metres.format(height)} · ${stage}`;
}

export const reading: TideReading = {
  station: 'lid-04',
  observedAt: new Date('2026-12-14T09:45:00Z'),
  height: 1.82,
  stage: 'flood',
};
