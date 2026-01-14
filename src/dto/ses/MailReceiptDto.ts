import { ReceiptActionDto } from '@/dto/ses/ReceiptActionDto';
import type { Verdict } from '@/interfaces/Verdict';
import { IsNotEmpty } from 'class-validator';

export class MailReceiptDto {
  timestamp: string;
  @IsNotEmpty()
  processingTimeMillis: number;
  recipients: string[];
  @IsNotEmpty()
  spamVerdict: Verdict;
  @IsNotEmpty()
  virusVerdict: Verdict;
  @IsNotEmpty()
  spfVerdict: Verdict;
  @IsNotEmpty()
  dkimVerdict: Verdict;
  @IsNotEmpty()
  dmarcVerdict: Verdict;
  dmarcPolicy: string;
  action: ReceiptActionDto;
}
