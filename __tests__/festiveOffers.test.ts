import { getActiveOffer, getOfferEndDate, festiveOffers } from '@/lib/festiveOffers';

describe('getActiveOffer', () => {
  it('starts an offer at midnight IST, not 05:30 IST', () => {
    expect(getActiveOffer(new Date('2026-12-23T23:59:59+05:30'))).toBeNull();
    expect(getActiveOffer(new Date('2026-12-24T00:00:00+05:30'))?.id).toBe('christmas-2026');
  });

  it('ends an offer at midnight IST, when the countdown reaches zero', () => {
    expect(getActiveOffer(new Date('2026-12-26T23:59:59+05:30'))?.id).toBe('christmas-2026');
    expect(getActiveOffer(new Date('2026-12-27T00:00:00+05:30'))).toBeNull();
  });

  it('never reports an offer whose countdown has already run out', () => {
    for (const offer of festiveOffers) {
      const justAfter = new Date(getOfferEndDate(offer).getTime() + 1000);
      expect(getActiveOffer(justAfter)?.id).not.toBe(offer.id);
    }
  });
});
