import { Song } from '../entities/song.entity';

export const ISongRepository = Symbol('ISongRepository');

export interface ISongRepository {
  findByTitleAndArtist(title: string, artistId: number): Promise<Song | null>;
  create(data: {
    title: string;
    duration: number;
    genre?: string;
    artistId: number;
  }): Promise<Song>;
  findOrCreate(data: {
    title: string;
    duration: number;
    genre?: string;
    artistId: number;
  }): Promise<Song>;
}
