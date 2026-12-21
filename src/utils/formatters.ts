export function formatNumberFa(value: number): string {
  return new Intl.NumberFormat('fa-IR').format(value);
}

export function formatToman(amount: number): string {
  if (amount === 0) return 'رایگان';
  return `${formatNumberFa(amount)} تومان`;
}

export function formatCapacityLabel(gb: number): string {
  if (gb >= 1000 && gb % 1000 === 0) {
    return `${formatNumberFa(gb / 1000)} ترابایت (${formatNumberFa(gb)} GB)`;
  }
  return `${formatNumberFa(gb)} گیگابایت`;
}
