import { IsOptional } from 'class-validator';

export class ReceiptActionDto {
  type: string;
  @IsOptional()
  topicArn: string;
}
