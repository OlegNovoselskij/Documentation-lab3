/**
 * Інтерфейс презентаційного рівня.
 * На даний момент не виконує жодної логіки — лише описує контракт.
 * Реалізація буде в наступних лабораторних.
 */
export interface IPlaylistController {
  requestPlaylist(userId: number): Promise<unknown>;
}
