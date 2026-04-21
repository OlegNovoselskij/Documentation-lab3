import { Injectable } from '@nestjs/common';
import { createReadStream } from 'fs';
import { createInterface } from 'readline';
import { ICsvReader, CsvRow } from '../interfaces/csv-reader.interface';

@Injectable()
export class CsvReaderService implements ICsvReader {
  async read(filePath: string): Promise<CsvRow[]> {
    const rows: CsvRow[] = [];
    const fileStream = createReadStream(filePath);
    const rl = createInterface({ input: fileStream, crlfDelay: Infinity });

    let isHeader = true;
    const headerMap: Record<string, number> = {};

    for await (const line of rl) {
      const values = this.parseCsvLine(line);

      if (isHeader) {
        values.forEach((val, idx) => {
          headerMap[val.trim().toLowerCase()] = idx;
        });
        isHeader = false;
        continue;
      }

      const getVal = (key: string): string =>
        (values[headerMap[key]] ?? '').trim();

      const title = getVal('title');
      const artist = getVal('artist');
      const durationStr = getVal('duration');
      const genre = getVal('genre') || 'Unknown';
      const userEmail = getVal('user_email') || getVal('useremail') || 'guest@spotify.local';
      const playlistName = getVal('playlist_name') || getVal('playlistname') || 'Default';

      if (!title || !artist) continue;

      const duration = parseInt(durationStr, 10) || 180;

      rows.push({
        title,
        artist,
        duration,
        genre,
        user_email: userEmail,
        playlist_name: playlistName,
      });
    }

    return rows;
  }

  private parseCsvLine(line: string): string[] {
    const result: string[] = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if ((char === ',' && !inQuotes) || char === '\n') {
        result.push(current);
        current = '';
      } else {
        current += char;
      }
    }
    result.push(current);
    return result;
  }
}
