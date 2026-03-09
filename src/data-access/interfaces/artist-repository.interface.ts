import { Artist } from '../entities/artist.entity';

export const IArtistRepository = Symbol('IArtistRepository');

export interface IArtistRepository {
  findByName(name: string): Promise<Artist | null>;
  create(name: string): Promise<Artist>;
  findOrCreate(name: string): Promise<Artist>;
}
