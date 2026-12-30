export function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

export function asString(value: unknown): string | null {
  if (typeof value === 'string' && value.length > 0) return value;
  if (typeof value === 'number') return String(value);
  return null;
}

/**
 * Whether a Cashfree order was created for this user, by the tag we set or by
 * the customer id. create-order sends the plain user id as customer id; older
 * orders carry it without dashes, so both forms are accepted.
 */
export function orderBelongsToUser(order: Record<string, unknown>, userId: string): boolean {
  const tags = asRecord(order.order_tags);
  const tagUserId = asString(tags.userId ?? tags.user_id);
  if (tagUserId) return tagUserId === userId;

  const customerId = asString(asRecord(order.customer_details).customer_id);
  return customerId === userId || customerId === userId.replace(/-/g, '');
}
