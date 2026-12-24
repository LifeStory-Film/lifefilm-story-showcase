// May and September are the busiest wedding months: every package costs $500 more on all dates.
export const BUSY_MONTH_FEE = 500
export const BUSY_MONTH_NOTE = 'Dates in May and September are $500 more per package.'

export function busyMonthFee(date: string): number {
  // date is YYYY-MM-DD from <input type="date">; read the month as text, so time zones do not shift it
  const month = Number(date.slice(5, 7))
  return month === 5 || month === 9 ? BUSY_MONTH_FEE : 0
}
