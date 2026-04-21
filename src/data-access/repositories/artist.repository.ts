import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Artist } from '../entities/artist.entity';
import { IArtistRepository } from '../interfaces/artist-repository.interface';

@Injectable()
export class ArtistRepository implements IArtistRepository {
  constructor(
    @InjectRepository(Artist)
    private readonly repo: Repository<Artist>,
  ) {}

  async findByName(name: string): Promise<Artist | null> {
    return this.repo.findOne({ where: { name } });
  }

  async findById(id: number): Promise<Artist | null> {
    return this.repo.findOne({ where: { artistId: id } });
  }

  async findAll(): Promise<Artist[]> {
    return this.repo.find({ order: { name: 'ASC' } });
  }

  async create(name: string): Promise<Artist> {
    const artist = this.repo.create({ name });
    return this.repo.save(artist);
  }

  async findOrCreate(name: string): Promise<Artist> {
    let artist = await this.findByName(name);
    if (!artist) {
      artist = await this.create(name);
    }
    return artist;
  }
}
