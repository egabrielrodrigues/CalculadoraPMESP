/** ISO (YYYY-MM-DD) interpreted strictly as a civil, not timestamp, date. */
export type CivilDate = string;

export interface ServiceDuration { days: number; years: number; months: number; remainingDays: number; }
