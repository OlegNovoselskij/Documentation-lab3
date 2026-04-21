import { Artist } from '../entities/artist.entity';

export const IArtistRepository = Symbol('IArtistRepository');

export interface IArtistRepository {
  findByName(name: string): Promise<Artist | null>;
  findById(id: number): Promise<Artist | null>;
  findAll(): Promise<Artist[]>;
  create(name: string): Promise<Artist>;
  findOrCreate(name: string): Promise<Artist>;
}
