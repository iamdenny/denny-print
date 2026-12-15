// Season windows are inclusive "MM-DD" ranges in the visitor's local date.
// A range whose start is after its end wraps across the new year.
export function inWindow(windows, date = new Date()) {
  const md = `${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate(),
  ).padStart(2, "0")}`;
  return windows.some(([start, end]) =>
    start <= end ? md >= start && md <= end : md >= start || md <= end,
  );
}
export function currentSeasonId(seasons, date = new Date()) {
  return seasons.find((season) => inWindow(season.windows, date))?.id || null;
}
