import { Injectable } from '@nestjs/common';
import { SesEventResponseDto } from './dto/response/SesEventResponseDto';
import { SesEventRequestDto } from './dto/request/SesEventRequestDto';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class AppService {
  getSesEvent(req: SesEventRequestDto): SesEventResponseDto {
    const dto = plainToInstance(SesEventResponseDto, req.Records[0], {
      excludeExtraneousValues: true,
    });
    return dto;
  }
}
