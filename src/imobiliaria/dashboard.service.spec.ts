import { Test, TestingModule } from '@nestjs/testing';
import { ImobiliariaService } from './dashboard.service';

describe('ImobiliariaService', () => {
  let service: ImobiliariaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ImobiliariaService],
    }).compile();

    service = module.get<ImobiliariaService>(ImobiliariaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
