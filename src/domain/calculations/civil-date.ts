import type { CivilDate, ServiceDuration } from "@/domain/models/civil-date";

const DAY = 86_400_000;
const parse = (date: CivilDate): Date => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`Data civil inválida: ${date}`);
  const result = new Date(`${date}T00:00:00.000Z`);
  if (Number.isNaN(result.getTime()) || format(result) !== date) throw new Error(`Data civil inválida: ${date}`);
  return result;
};
const format = (date: Date): CivilDate => date.toISOString().slice(0, 10);
export const compareDates = (a: CivilDate, b: CivilDate) => parse(a).getTime() - parse(b).getTime();
export const addDays = (date: CivilDate, days: number): CivilDate => format(new Date(parse(date).getTime() + days * DAY));
export const addYears = (date: CivilDate, years: number): CivilDate => {
  const value = parse(date); const day = value.getUTCDate();
  value.setUTCFullYear(value.getUTCFullYear() + years, value.getUTCMonth(), 1);
  const last = new Date(Date.UTC(value.getUTCFullYear(), value.getUTCMonth() + 1, 0)).getUTCDate();
  value.setUTCDate(Math.min(day, last)); return format(value);
};
export const addMonths = (date: CivilDate, months: number): CivilDate => {
  const value = parse(date); const day = value.getUTCDate();
  value.setUTCDate(1); value.setUTCMonth(value.getUTCMonth() + months);
  const last = new Date(Date.UTC(value.getUTCFullYear(), value.getUTCMonth() + 1, 0)).getUTCDate();
  value.setUTCDate(Math.min(day, last)); return format(value);
};
/** Number of days in [inicio, fim), preserving legal day precision. */
export const daysBetween = (inicio: CivilDate, fim: CivilDate): number => Math.round((parse(fim).getTime() - parse(inicio).getTime()) / DAY);
export const durationBetween = (inicio: CivilDate, fim: CivilDate): ServiceDuration => {
  const days = daysBetween(inicio, fim); if (days < 0) throw new Error("Período invertido");
  let cursor = inicio; let years = 0; while (compareDates(addYears(cursor, 1), fim) <= 0) { cursor = addYears(cursor, 1); years++; }
  let months = 0; while (true) { const next = addMonths(cursor, 1); if (compareDates(next, fim) > 0) break; cursor = next; months++; }
  return { days, years, months, remainingDays: daysBetween(cursor, fim) };
};
export const maxDate = (...dates: readonly CivilDate[]): CivilDate => dates.reduce((max, date) => compareDates(date, max) > 0 ? date : max);
