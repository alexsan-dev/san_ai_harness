export function renderReceiptBanner({ recipientId, amount, currency }) {
  return `Receipt for ${recipientId} (${amount} ${currency}): Lorem ipsum dolor sit amet, consectetur adipiscing elit.`;
}
