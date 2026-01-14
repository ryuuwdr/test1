import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SesEventRequestDto } from './dto/request/SesEventRequestDto';
import { SesEventPayload } from './../test/mocks/SesEventPayload';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('getSesEvent()', () => {
    it('should return spam property in response', () => {
      expect(
        appController.getSesEvent(SesEventPayload as SesEventRequestDto).spam,
      ).toBeDefined();
    });
  });

  describe('getSesEvent() - processingTimeMillis > 1000', () => {
    it('should return "retrasado" = true', () => {
      const payload = SesEventPayload;
      payload.Records[0].ses.receipt.processingTimeMillis = 1500;

      expect(
        appController.getSesEvent(payload as SesEventRequestDto).retrasado,
      ).toBe(true);
    });
  });
});
