import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { ListeningStatistics } from './listening-statistics.entity';
import { Song } from './song.entity';

@Entity('song_play_stats')
export class SongPlayStat {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int', default: 0 })
  playCount: number;

  @Column({ type: 'timestamp', nullable: true })
  lastPlayed: Date;

  @Column({ name: 'listening_statistics_id' })
  listeningStatisticsId: number;

  @Column({ name: 'song_id' })
  songId: number;

  @ManyToOne(() => ListeningStatistics, (stats) => stats.songStats, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'listening_statistics_id' })
  listeningStatistics: ListeningStatistics;

  @ManyToOne(() => Song, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'song_id' })
  song: Song;
}
