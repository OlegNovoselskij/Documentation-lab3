/**
 * Інтерфейс презентаційного рівня.
 * На даний момент не виконує жодної логіки — лише описує контракт.
 * Відповідає Use Case діаграмі: Register, Confirm Email, Login
 */
export interface IAuthController {
  register(email: string, password: string): Promise<unknown>;
  confirmEmail(token: string): Promise<unknown>;
  login(email: string, password: string): Promise<unknown>;
}
