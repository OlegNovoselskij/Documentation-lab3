import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Artist } from './entities/artist.entity';
import { Song } from './entities/song.entity';
import { User } from './entities/user.entity';
import { Playlist } from './entities/playlist.entity';
import { Player } from './entities/player.entity';
import { ListeningStatistics } from './entities/listening-statistics.entity';
import { SongPlayStat } from './entities/song-play-stat.entity';
import { ArtistRepository } from './repositories/artist.repository';
import { SongRepository } from './repositories/song.repository';
import { UserRepository } from './repositories/user.repository';
import { PlaylistRepository } from './repositories/playlist.repository';
import { CsvReaderService } from './services/csv-reader.service';
import { IArtistRepository } from './interfaces/artist-repository.interface';
import { ISongRepository } from './interfaces/song-repository.interface';
import { IUserRepository } from './interfaces/user-repository.interface';
import { IPlaylistRepository } from './interfaces/playlist-repository.interface';
import { ICsvReader } from './interfaces/csv-reader.interface';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Artist,
      Song,
      User,
      Playlist,
      Player,
      ListeningStatistics,
      SongPlayStat,
    ]),
  ],
  providers: [
    CsvReaderService,
    {
      provide: 'ICsvReader',
      useClass: CsvReaderService,
    },
    ArtistRepository,
    {
      provide: 'IArtistRepository',
      useClass: ArtistRepository,
    },
    SongRepository,
    {
      provide: 'ISongRepository',
      useClass: SongRepository,
    },
    UserRepository,
    {
      provide: 'IUserRepository',
      useClass: UserRepository,
    },
    PlaylistRepository,
    {
      provide: 'IPlaylistRepository',
      useClass: PlaylistRepository,
    },
  ],
  exports: [
    'ICsvReader',
    'IArtistRepository',
    'ISongRepository',
    'IUserRepository',
    'IPlaylistRepository',
  ],
})
export class DataAccessModule {}
