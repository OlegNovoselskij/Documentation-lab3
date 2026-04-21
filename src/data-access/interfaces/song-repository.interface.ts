import { Song } from '../entities/song.entity';

export const ISongRepository = Symbol('ISongRepository');

export interface ISongRepository {
  findAll(): Promise<Song[]>;
  findById(songId: number): Promise<Song | null>;
  findByTitleAndArtist(title: string, artistId: number): Promise<Song | null>;
  create(data: {
    title: string;
    duration: number;
    genre?: string;
    artistId: number;
  }): Promise<Song>;
  update(
    songId: number,
    data: { title: string; duration: number; genre?: string; artistId: number },
  ): Promise<Song | null>;
  delete(songId: number): Promise<boolean>;
  findOrCreate(data: {
    title: string;
    duration: number;
    genre?: string;
    artistId: number;
  }): Promise<Song>;
}
