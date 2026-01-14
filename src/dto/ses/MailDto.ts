import { NameValue } from '@/dto/NameValue';
import { CommonHeadersDto } from '@/dto/ses/CommonHeadersDto';
import { ArrayNotEmpty, IsNotEmpty } from 'class-validator';

export class MailDto {
  @IsNotEmpty()
  timestamp: string;
  @IsNotEmpty()
  source: string;
  messageId: string;
  @ArrayNotEmpty()
  destination: string[];
  headersTruncated: boolean;
  headers: NameValue[];
  commonHeaders: CommonHeadersDto;
}
