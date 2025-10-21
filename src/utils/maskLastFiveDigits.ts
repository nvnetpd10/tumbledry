export default function maskLastFiveDigits(input) {
  const str = input?.toString(); // Ensure it's a string
  if (str?.length <= 5) {
    return 'X'?.repeat(str?.length); // Mask entire string if it's 5 digits or less
  }
  const visiblePart = str?.slice(0, -5);
  const maskedPart = 'X'?.repeat(5);
  return visiblePart + maskedPart;
};