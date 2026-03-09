import { Injectable, Inject } from '@nestjs/common';
import { ICsvReader } from '../../data-access/interfaces/csv-reader.interface';
import { IArtistRepository } from '../../data-access/interfaces/artist-repository.interface';
import { ISongRepository } from '../../data-access/interfaces/song-repository.interface';
import { IUserRepository } from '../../data-access/interfaces/user-repository.interface';
import { IPlaylistRepository } from '../../data-access/interfaces/playlist-repository.interface';

@Injectable()
export class DataImportService {
  constructor(
    @Inject('ICsvReader')
    private readonly csvReader: ICsvReader,
    @Inject('IArtistRepository')
    private readonly artistRepository: IArtistRepository,
    @Inject('ISongRepository')
    private readonly songRepository: ISongRepository,
    @Inject('IUserRepository')
    private readonly userRepository: IUserRepository,
    @Inject('IPlaylistRepository')
    private readonly playlistRepository: IPlaylistRepository,
  ) {}

  async importFromCsv(filePath: string): Promise<{ imported: number; errors: number }> {
    const rows = await this.csvReader.read(filePath);
    let imported = 0;
    let errors = 0;

    for (const row of rows) {
      try {
        const artist = await this.artistRepository.findOrCreate(row.artist);
        const user = await this.userRepository.findOrCreate({
          email: row.user_email,
          password: 'imported-user-placeholder',
        });
        const song = await this.songRepository.findOrCreate({
          title: row.title,
          duration: row.duration,
          genre: row.genre,
          artistId: artist.artistId,
        });
        const playlist = await this.playlistRepository.findOrCreate({
          name: row.playlist_name,
          userId: user.id,
        });
        await this.playlistRepository.addSong(playlist.playlistId, song.songId);
        imported++;
      } catch (err) {
        errors++;
      }
    }

    return { imported, errors };
  }
}
