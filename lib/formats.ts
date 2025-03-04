

export const getPublicIdFromCloudinaryURL = (url: string) => {
  // Split the URL using '/' as the delimiter
  const parts = url.split('/');

  // Find the index of 'upload' in the array
  const uploadIndex = parts.indexOf('courses_images');

  // The public ID is the next part after 'upload'
  const publicId = "courses_images/" + parts[uploadIndex + 1];

  return publicId;
}

export function formatPlural(
  count: number,
  { singular, plural }: { singular: string; plural: string },
  { includeCount = true } = {}
) {
  const word = count === 1 ? singular : plural

  return includeCount ? `${count} ${word}` : word
}

export function formatPrice(amount: number, { showZeroAsNumber = false } = {}) {
  const formatter = new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: "Eth",
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  })

  if (amount === 0 && !showZeroAsNumber) return "Free"
  return formatter.format(amount)
}

const DATE_FORMATTER = new Intl.DateTimeFormat(undefined, {
  dateStyle: "medium",
  timeStyle: "short",
})

export function formatDate(date: Date) {
  return DATE_FORMATTER.format(date)
}

export function formatNumber(
  number: number,
  options?: Intl.NumberFormatOptions
) {
  const formatter = new Intl.NumberFormat(undefined, options)
  return formatter.format(number)
}
