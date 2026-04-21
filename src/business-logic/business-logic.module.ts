import { Module } from '@nestjs/common';
import { DataAccessModule } from '../data-access/data-access.module';
import { DataImportService } from './services/data-import.service';
import { SongManagementService } from './services/song-management.service';

@Module({
  imports: [DataAccessModule],
  providers: [DataImportService, SongManagementService],
  exports: [DataImportService, SongManagementService],
})
export class BusinessLogicModule {}
