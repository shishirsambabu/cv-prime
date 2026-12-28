import { orderBelongsToUser } from '@/lib/cashfreeOrder';

const USER = '11111111-1111-4111-8111-111111111111';
const OTHER = '22222222-2222-4222-8222-222222222222';

describe('orderBelongsToUser', () => {
  it('matches the user id we tag orders with', () => {
    expect(orderBelongsToUser({ order_tags: { userId: USER } }, USER)).toBe(true);
    expect(orderBelongsToUser({ order_tags: { userId: OTHER } }, USER)).toBe(false);
  });

  it('matches the customer id create-order sends when tags are missing', () => {
    // Only the older dash-less form was accepted, so a paid order without tags
    // was not recognised on return from checkout.
    expect(orderBelongsToUser({ customer_details: { customer_id: USER } }, USER)).toBe(true);
    expect(
      orderBelongsToUser({ customer_details: { customer_id: USER.replace(/-/g, '') } }, USER)
    ).toBe(true);
  });

  it("refuses another user's order and an empty response", () => {
    expect(orderBelongsToUser({ customer_details: { customer_id: OTHER } }, USER)).toBe(false);
    expect(
      orderBelongsToUser(
        { order_tags: { userId: OTHER }, customer_details: { customer_id: USER } },
        USER
      )
    ).toBe(false);
    expect(orderBelongsToUser({}, USER)).toBe(false);
  });
});
