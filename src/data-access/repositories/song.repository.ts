import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Song } from '../entities/song.entity';
import { ISongRepository } from '../interfaces/song-repository.interface';

@Injectable()
export class SongRepository implements ISongRepository {
  constructor(
    @InjectRepository(Song)
    private readonly repo: Repository<Song>,
  ) {}

  async findAll(): Promise<Song[]> {
    return this.repo.find({
      relations: ['artist'],
      order: { songId: 'ASC' },
    });
  }

  async findById(songId: number): Promise<Song | null> {
    return this.repo.findOne({
      where: { songId },
      relations: ['artist'],
    });
  }

  async findByTitleAndArtist(title: string, artistId: number): Promise<Song | null> {
    return this.repo.findOne({
      where: { title, artistId },
    });
  }

  async create(data: {
    title: string;
    duration: number;
    genre?: string;
    artistId: number;
  }): Promise<Song> {
    const song = this.repo.create(data);
    return this.repo.save(song);
  }

  async update(
    songId: number,
    data: { title: string; duration: number; genre?: string; artistId: number },
  ): Promise<Song | null> {
    const song = await this.repo.findOne({ where: { songId } });
    if (!song) return null;

    song.title = data.title;
    song.duration = data.duration;
    song.genre = data.genre ?? 'Unknown';
    song.artistId = data.artistId;

    return this.repo.save(song);
  }

  async delete(songId: number): Promise<boolean> {
    const song = await this.repo.findOne({
      where: { songId },
      relations: ['playlists'],
    });
    if (!song) return false;

    if (song.playlists?.length) {
      await this.repo
        .createQueryBuilder()
        .relation(Song, 'playlists')
        .of(songId)
        .remove(song.playlists.map((playlist) => playlist.playlistId));
    }

    const result = await this.repo.delete({ songId });
    return (result.affected ?? 0) > 0;
  }

  async findOrCreate(data: {
    title: string;
    duration: number;
    genre?: string;
    artistId: number;
  }): Promise<Song> {
    let song = await this.findByTitleAndArtist(data.title, data.artistId);
    if (!song) {
      song = await this.create(data);
    }
    return song;
  }
}
