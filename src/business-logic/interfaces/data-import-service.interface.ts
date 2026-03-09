export const IDataImportService = Symbol('IDataImportService');

export interface IDataImportService {
  importFromCsv(filePath: string): Promise<{ imported: number; errors: number }>;
}
