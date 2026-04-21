import { NestFactory } from '@nestjs/core';
import { AppModule } from '../src/app.module';
import { DataImportService } from '../src/business-logic/services/data-import.service';
import * as path from 'path';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.createApplicationContext(AppModule);
  const importService = app.get(DataImportService);

  const filePath = path.join(__dirname, '../data.csv');
  console.log('Import data from:', filePath);

  const result = await importService.importFromCsv(filePath);
  console.log(`Imported: ${result.imported} records`);
  if (result.errors > 0) {
    console.log(`Errors: ${result.errors}`);
  }

  await app.close();
}

bootstrap().catch((err) => {
  console.error('Import error:', err);
  process.exit(1);
});
