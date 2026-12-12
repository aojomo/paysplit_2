// Keep decimal input as text until it is represented in the integer units expected by the API.
export function toMinorUnits(value: string) {
  const [whole, fraction = ''] = value.split('.');
  return (BigInt(whole) * BigInt(100) + BigInt((fraction + '00').slice(0, 2))).toString();
}

export function toBasisPoints(value: string) {
  const [whole, fraction = ''] = value.split('.');
  return Number(BigInt(whole) * BigInt(100) + BigInt((fraction + '00').slice(0, 2)));
}
