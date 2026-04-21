import { Playlist } from '../entities/playlist.entity';

export const IPlaylistRepository = Symbol('IPlaylistRepository');

export interface IPlaylistRepository {
  findByNameAndUser(name: string, userId: number): Promise<Playlist | null>;
  create(data: { name: string; userId: number }): Promise<Playlist>;
  findOrCreate(data: { name: string; userId: number }): Promise<Playlist>;
  addSong(playlistId: number, songId: number): Promise<void>;
}
