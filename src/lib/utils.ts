import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Formats temperature values consistently across station widgets */
export function formatTemperature(celsius: number | null | undefined, precision = 1): string {
  if (celsius === null || celsius === undefined || Number.isNaN(celsius)) return '-- °C';
  return `${celsius.toFixed(precision)} °C`;
}

/** Formats wind speed with standard km/h unit */
export function formatWindSpeed(kmh: number | null | undefined, precision = 0): string {
  if (kmh === null || kmh === undefined || Number.isNaN(kmh)) return '-- km/h';
  return `${kmh.toFixed(precision)} km/h`;
}

/** Formats power values (kW or MW) dynamically based on magnitude */
export function formatPowerKw(kw: number | null | undefined): string {
  if (kw === null || kw === undefined || Number.isNaN(kw)) return '-- kW';
  if (Math.abs(kw) >= 1000) {
    return `${(kw / 1000).toFixed(2)} MW`;
  }
  return `${kw.toFixed(1)} kW`;
}
