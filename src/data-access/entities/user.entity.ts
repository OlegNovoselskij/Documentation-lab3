import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  OneToOne,
} from 'typeorm';
import { Playlist } from './playlist.entity';
import { Player } from './player.entity';
import { ListeningStatistics } from './listening-statistics.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255, unique: true })
  email: string;

  @Column({ type: 'varchar', length: 255 })
  password: string;

  @OneToMany(() => Playlist, (playlist) => playlist.user)
  playlists: Playlist[];

  @OneToOne(() => Player, (player) => player.user)
  player: Player;

  @OneToOne(() => ListeningStatistics, (stats) => stats.user)
  listeningStatistics: ListeningStatistics;
}
