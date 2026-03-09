import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { User } from './user.entity';
import { SongPlayStat } from './song-play-stat.entity';

@Entity('listening_statistics')
export class ListeningStatistics {
  @PrimaryGeneratedColumn()
  statId: number;

  @Column({ name: 'user_id', unique: true })
  userId: number;

  @OneToOne(() => User, (user) => user.listeningStatistics, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @OneToMany(() => SongPlayStat, (stat) => stat.listeningStatistics)
  songStats: SongPlayStat[];
}
