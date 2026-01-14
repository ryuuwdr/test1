import { Expose, Transform } from 'class-transformer';
import { RecordDto } from '@/dto/ses/RecordDto';
import { getUserFromEmail } from '@/utils/utils';

export class SesEventResponseDto {
  @Expose()
  @Transform(
    ({ obj }: { obj: RecordDto }) =>
      obj.ses.receipt.spamVerdict.status === 'PASS',
  )
  spam: boolean;

  @Expose()
  @Transform(
    ({ obj }: { obj: RecordDto }) =>
      obj.ses.receipt.virusVerdict.status === 'PASS',
  )
  virus: boolean;

  @Expose()
  @Transform(
    ({ obj }: { obj: RecordDto }) =>
      obj.ses.receipt.spfVerdict.status === 'PASS' &&
      obj.ses.receipt.dkimVerdict.status === 'PASS' &&
      obj.ses.receipt.dmarcVerdict.status === 'PASS',
  )
  dns: boolean;

  @Expose()
  @Transform(({ obj }: { obj: RecordDto }) =>
    new Date(obj.ses.mail.timestamp).toLocaleString('default', {
      month: 'long',
    }),
  )
  mes: string;

  @Expose()
  @Transform(
    ({ obj }: { obj: RecordDto }) =>
      obj.ses.receipt.processingTimeMillis > 1000,
  )
  retrasado: boolean;

  @Expose()
  @Transform(({ obj }: { obj: RecordDto }) =>
    getUserFromEmail(obj.ses.mail.source),
  )
  emisor: string;

  @Expose()
  @Transform(({ obj }: { obj: RecordDto }) =>
    obj.ses.mail.destination.map((email) => getUserFromEmail(email)),
  )
  receptor: string[];
}
