import { SimpleEmailServiceDto } from '@/dto/ses/SimpleEmailServiceDto';
import { Expose, Type } from 'class-transformer';
import { IsNotEmptyObject, ValidateNested } from 'class-validator';

export class RecordDto {
  eventVersion: string;
  @Expose()
  @IsNotEmptyObject()
  @ValidateNested()
  @Type(() => SimpleEmailServiceDto)
  ses: SimpleEmailServiceDto;
  eventSource: string;
}
