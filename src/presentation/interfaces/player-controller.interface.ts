/**
 * Інтерфейс презентаційного рівня.
 * На даний момент не виконує жодної логіки — лише описує контракт.
 * Відповідає діаграмі послідовності: User -> play(song) -> Player
 */
export interface IPlayerController {
  play(songId: number): Promise<unknown>;
  pause(): Promise<unknown>;
  stop(): Promise<unknown>;
}
