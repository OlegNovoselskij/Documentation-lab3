import { Module } from '@nestjs/common';
import { DataAccessModule } from '../data-access/data-access.module';
import { DataImportService } from './services/data-import.service';

@Module({
  imports: [DataAccessModule],
  providers: [DataImportService],
  exports: [DataImportService],
})
export class BusinessLogicModule {}
