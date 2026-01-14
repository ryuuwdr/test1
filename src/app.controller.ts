import { Body, Controller, Post } from '@nestjs/common';
import { AppService } from './app.service';
import { SesEventResponseDto } from './dto/response/SesEventResponseDto';
import { SesEventRequestDto } from './dto/request/SesEventRequestDto';

@Controller('api/ses')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Post('event')
  getSesEvent(@Body() body: SesEventRequestDto): SesEventResponseDto {
    return this.appService.getSesEvent(body);
  }
}
