export function formatMinorUnits(minor: string, currency = 'NGN') {
  const amount = BigInt(minor);
  const zero = BigInt(0);
  const hundred = BigInt(100);
  const negative = amount < zero;
  const absolute = negative ? -amount : amount;
  const whole = absolute / hundred;
  const fraction = (absolute % hundred).toString().padStart(2, '0');
  const formatter = new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const parts = formatter.formatToParts(whole);
  let fractionSet = false;
  const formatted = parts
    .map((part) => {
      if (part.type === 'fraction' && !fractionSet) {
        fractionSet = true;
        return fraction;
      }
      return part.value;
    })
    .join('');
  return negative ? '-' + formatted : formatted;
}
