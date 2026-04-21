import { User } from '../entities/user.entity';

export const IUserRepository = Symbol('IUserRepository');

export interface IUserRepository {
  findByEmail(email: string): Promise<User | null>;
  create(data: { email: string; password: string }): Promise<User>;
  findOrCreate(data: { email: string; password: string }): Promise<User>;
}
