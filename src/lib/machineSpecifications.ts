// Preserve source values; adapt only separators and number spacing to French.
export function formatMachineSpecification(value: string): string {
  return value
    .replace(/ to /g, " à ")
    .replace(/ [x\u0445] /g, " × ")
    .replace(/\d{4,}/g, (digits) => digits.replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f"));
}
