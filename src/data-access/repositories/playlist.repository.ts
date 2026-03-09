import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Playlist } from '../entities/playlist.entity';
import { IPlaylistRepository } from '../interfaces/playlist-repository.interface';

@Injectable()
export class PlaylistRepository implements IPlaylistRepository {
  constructor(
    @InjectRepository(Playlist)
    private readonly repo: Repository<Playlist>,
  ) {}

  async findByNameAndUser(name: string, userId: number): Promise<Playlist | null> {
    return this.repo.findOne({
      where: { name, userId },
    });
  }

  async create(data: { name: string; userId: number }): Promise<Playlist> {
    const playlist = this.repo.create(data);
    return this.repo.save(playlist);
  }

  async findOrCreate(data: { name: string; userId: number }): Promise<Playlist> {
    let playlist = await this.findByNameAndUser(data.name, data.userId);
    if (!playlist) {
      playlist = await this.create(data);
    }
    return playlist;
  }

  async addSong(playlistId: number, songId: number): Promise<void> {
    const playlist = await this.repo.findOne({
      where: { playlistId },
      relations: ['songs'],
    });
    if (!playlist) return;

    const hasSong = playlist.songs?.some((s) => s.songId === songId);
    if (!hasSong) {
      await this.repo
        .createQueryBuilder()
        .relation(Playlist, 'songs')
        .of(playlistId)
        .add(songId);
    }
  }
}
