export const REFUND_REASONS = ['DUPLICATE', 'FRAUDULENT', 'REQUESTED_BY_CUSTOMER'];

export function assertRefundReason(reason) {
  if (!REFUND_REASONS.includes(reason)) {
    throw new Error(`Unknown refund reason: ${reason}`);
  }
}
