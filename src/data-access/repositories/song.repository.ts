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
