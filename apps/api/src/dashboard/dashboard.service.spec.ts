import { DashboardService } from './dashboard.service.js';

describe('DashboardService', () => {
  afterEach(() => vi.useRealTimers());

  it('returns confirmed receipt totals and zero-filled months from the six month window', async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-09T12:00:00.000Z'));
    const findMany = vi.fn().mockResolvedValue([
      {
        amountMinor: 12500000n,
        currency: 'NGN',
        confirmedAt: new Date('2026-12-05T08:00:00.000Z'),
      },
      {
        amountMinor: 875000n,
        currency: 'NGN',
        confirmedAt: new Date('2026-10-05T08:00:00.000Z'),
      },
    ]);
    const service = new DashboardService({ salaryReceipt: { findMany } } as never);

    const result = await service.summary('user-1');

    expect(findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: expect.objectContaining({ userId: 'user-1' }),
        orderBy: { confirmedAt: 'desc' },
      }),
    );
    expect(result.currencies).toEqual([
      {
        currency: 'NGN',
        totalReceivedMinor: '13375000',
        receiptCount: 2,
        months: [
          { month: '2026-07-01', receivedMinor: '0' },
          { month: '2026-08-01', receivedMinor: '0' },
          { month: '2026-09-01', receivedMinor: '0' },
          { month: '2026-10-01', receivedMinor: '875000' },
          { month: '2026-11-01', receivedMinor: '0' },
          { month: '2026-12-01', receivedMinor: '12500000' },
        ],
      },
    ]);
    expect(result.latestConfirmedAt).toBe('2026-12-05T08:00:00.000Z');
  });

  it('returns no currency totals when there are no confirmed receipts', async () => {
    const service = new DashboardService({
      salaryReceipt: { findMany: vi.fn().mockResolvedValue([]) },
    } as never);

    await expect(service.summary('user-empty')).resolves.toMatchObject({
      currencies: [],
      latestConfirmedAt: null,
    });
  });
});
