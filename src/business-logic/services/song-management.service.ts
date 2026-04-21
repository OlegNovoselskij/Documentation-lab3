import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { IArtistRepository } from '../../data-access/interfaces/artist-repository.interface';
import { ISongRepository } from '../../data-access/interfaces/song-repository.interface';

export interface SongFormInput {
  title: string;
  duration: number;
  genre?: string;
  artistName: string;
}

@Injectable()
export class SongManagementService {
  constructor(
    @Inject('ISongRepository')
    private readonly songRepository: ISongRepository,
    @Inject('IArtistRepository')
    private readonly artistRepository: IArtistRepository,
  ) {}

  async listSongs() {
    return this.songRepository.findAll();
  }

  async getSongById(songId: number) {
    const song = await this.songRepository.findById(songId);
    if (!song) {
      throw new NotFoundException(`Song ${songId} not found`);
    }
    return song;
  }

  async createSong(input: SongFormInput) {
    const artist = await this.artistRepository.findOrCreate(input.artistName.trim());
    return this.songRepository.create({
      title: input.title.trim(),
      duration: input.duration,
      genre: input.genre?.trim() || 'Unknown',
      artistId: artist.artistId,
    });
  }

  async updateSong(songId: number, input: SongFormInput) {
    const artist = await this.artistRepository.findOrCreate(input.artistName.trim());
    const updated = await this.songRepository.update(songId, {
      title: input.title.trim(),
      duration: input.duration,
      genre: input.genre?.trim() || 'Unknown',
      artistId: artist.artistId,
    });
    if (!updated) {
      throw new NotFoundException(`Song ${songId} not found`);
    }
    return updated;
  }

  async deleteSong(songId: number) {
    const deleted = await this.songRepository.delete(songId);
    if (!deleted) {
      throw new NotFoundException(`Song ${songId} not found`);
    }
  }
}
