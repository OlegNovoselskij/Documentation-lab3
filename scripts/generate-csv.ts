/**
 * Модуль для генерації CSV-файлу з даними.
 * Запускається з командного рядка: npm run generate:csv
 *
 * Відповідає вимогам лабораторної 2:
 * - Всі дані в одному файлі
 * - Мінімум 1000 рядків
 */
import * as fs from 'fs';
import * as path from 'path';

const USERS = [
  'user1@spotify.local',
  'user2@spotify.local',
  'user3@spotify.local',
  'user4@spotify.local',
  'user5@spotify.local',
  'user6@spotify.local',
  'user7@spotify.local',
  'user8@spotify.local',
  'user9@spotify.local',
  'user10@spotify.local',
];

const PLAYLISTS = [
  'Favorites',
  'Workout',
  'Chill',
  'Party',
  'Study',
  'Road Trip',
  'Sleep',
  'Running',
  'Coding',
  'Relax',
];

const GENRES = ['Pop', 'Rock', 'Jazz', 'Electronic', 'Classical', 'Hip-Hop', 'R&B', 'Country'];

const generateData = (): void => {
  const filePath = path.join(__dirname, '../data.csv');
  const header =
    'title,artist,duration,genre,user_email,playlist_name\n';
  const rows: string[] = [];

  for (let i = 1; i <= 1000; i++) {
    const title = `Song_${i}`;
    const artist = `Artist_${Math.ceil(i / 10)}`;
    const genre = GENRES[i % GENRES.length];
    const duration = Math.floor(Math.random() * (300 - 120 + 1)) + 120;
    const userEmail = USERS[i % USERS.length];
    const playlistName = PLAYLISTS[i % PLAYLISTS.length];

    rows.push(`${title},${artist},${duration},${genre},${userEmail},${playlistName}`);
  }

  fs.writeFileSync(filePath, header + rows.join('\n'));
  console.log('File data.csv with 1000 rows successfully created!');
};

generateData();
