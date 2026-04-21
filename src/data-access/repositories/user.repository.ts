import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { IUserRepository } from '../interfaces/user-repository.interface';

@Injectable()
export class UserRepository implements IUserRepository {
  constructor(
    @InjectRepository(User)
    private readonly repo: Repository<User>,
  ) {}

  async findByEmail(email: string): Promise<User | null> {
    return this.repo.findOne({ where: { email } });
  }

  async create(data: { email: string; password: string }): Promise<User> {
    const user = this.repo.create(data);
    return this.repo.save(user);
  }

  async findOrCreate(data: { email: string; password: string }): Promise<User> {
    let user = await this.findByEmail(data.email);
    if (!user) {
      user = await this.create(data);
    }
    return user;
  }
}
