export const ICsvReader = Symbol('ICsvReader');

export interface CsvRow {
  title: string;
  artist: string;
  duration: number;
  genre: string;
  user_email: string;
  playlist_name: string;
}

export interface ICsvReader {
  read(filePath: string): Promise<CsvRow[]>;
}
