export const SesEventPayload = {
  Records: [
    {
      ses: {
        receipt: {
          processingTimeMillis: 222,
          spamVerdict: { status: 'PASS' },
          virusVerdict: { status: 'PASS' },
          spfVerdict: { status: 'PASS' },
          dkimVerdict: { status: 'PASS' },
          dmarcVerdict: { status: 'PASS' },
        },
        mail: {
          timestamp: '2026-01-14T00:00:00.000Z',
          source: 'test',
          destination: ['fher.cardoza@gmail.com'],
        },
      },
    },
  ],
};
