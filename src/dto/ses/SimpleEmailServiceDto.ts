import { MailReceiptDto } from '@/dto/ses/MailReceiptDto';
import { MailDto } from '@/dto/ses/MailDto';
import { IsNotEmptyObject, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class SimpleEmailServiceDto {
  @IsNotEmptyObject()
  @ValidateNested()
  @Type(() => MailReceiptDto)
  receipt: MailReceiptDto;
  @IsNotEmptyObject()
  @ValidateNested()
  @Type(() => MailDto)
  mail: MailDto;
}
