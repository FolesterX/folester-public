export interface FolesterClientOptions {
  baseUrl: string;
  fetch?: typeof fetch;
  credentials?: RequestCredentials;
  headers?: Record<string, string>;
}

export interface RequestOptions {
  method?: string;
  query?: Record<string, unknown>;
  body?: unknown;
  headers?: Record<string, string>;
  signal?: AbortSignal;
}

export class FolesterApiError extends Error {
  status?: number;
  code?: string;
  details?: unknown;
  constructor(message: string, options?: { status?: number; code?: string; details?: unknown });
}

export class FolesterClient {
  constructor(options: FolesterClientOptions);
  request(path: string, options?: RequestOptions): Promise<unknown>;
  getFrames(options?: { sort?: string; query?: string; signal?: AbortSignal }): Promise<unknown>;
  getFrame(id: string, options?: RequestOptions): Promise<unknown>;
  getNfts(options?: { offset?: number; limit?: number; filter?: string; query?: string; owner?: string; signal?: AbortSignal }): Promise<unknown>;
  getNft(id: string, options?: RequestOptions): Promise<unknown>;
  getNftBounty(options?: RequestOptions): Promise<unknown>;
  getFramesLeaderboard(query?: Record<string, unknown>, options?: Omit<RequestOptions, "query">): Promise<unknown>;
  getNftLeaderboard(query?: Record<string, unknown>, options?: Omit<RequestOptions, "query">): Promise<unknown>;
  getMarketsLeaderboard(query?: Record<string, unknown>, options?: Omit<RequestOptions, "query">): Promise<unknown>;
}
