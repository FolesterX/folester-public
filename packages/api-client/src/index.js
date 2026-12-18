export class FolesterApiError extends Error {
  constructor(message, { status, code, details } = {}) {
    super(message);
    this.name = "FolesterApiError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

function safePath(path) {
  if (typeof path !== "string" || !path.startsWith("/") || path.startsWith("//")) {
    throw new TypeError("API path must be an absolute path on the configured API origin.");
  }
  const parsed = new URL(path, "https://folester.invalid");
  if (parsed.origin !== "https://folester.invalid") throw new TypeError("Cross-origin API paths are not allowed.");
  return `${parsed.pathname}${parsed.search}`;
}

export class FolesterClient {
  constructor({ baseUrl, fetch: fetchImpl = globalThis.fetch, credentials = "same-origin", headers = {} } = {}) {
    if (!baseUrl) throw new TypeError("baseUrl is required.");
    const parsed = new URL(baseUrl);
    if (!/^https?:$/.test(parsed.protocol)) throw new TypeError("baseUrl must use HTTP or HTTPS.");
    if (parsed.username || parsed.password) throw new TypeError("Credentials must not be embedded in baseUrl.");
    if (typeof fetchImpl !== "function") throw new TypeError("A Fetch API implementation is required.");
    this.baseUrl = parsed.toString().replace(/\/$/, "");
    this.fetch = fetchImpl;
    this.credentials = credentials;
    this.headers = { accept: "application/json", ...headers };
  }

  async request(path, { method = "GET", query, body, headers = {}, signal } = {}) {
    const target = new URL(safePath(path), this.baseUrl);
    for (const [key, value] of Object.entries(query ?? {})) {
      if (value === undefined || value === null || value === "") continue;
      if (Array.isArray(value)) value.forEach((item) => target.searchParams.append(key, String(item)));
      else target.searchParams.set(key, String(value));
    }
    const endpoint = `${target.pathname}${target.search}`;
    let response;
    try {
      response = await this.fetch(`${this.baseUrl}${endpoint}`, {
        method,
        credentials: this.credentials,
        headers: { ...this.headers, ...(body === undefined ? {} : { "content-type": "application/json" }), ...headers },
        body: body === undefined ? undefined : JSON.stringify(body),
        signal,
      });
    } catch (error) {
      if (error?.name === "AbortError") throw error;
      throw new FolesterApiError("Could not reach the Folester API.", { code: "network_error", details: error });
    }

    const raw = await response.text();
    let payload;
    try { payload = raw ? JSON.parse(raw) : null; }
    catch { payload = { message: raw.slice(0, 1000) }; }

    if (!response.ok) {
      throw new FolesterApiError(payload?.message || payload?.error || `Folester API returned HTTP ${response.status}.`, {
        status: response.status,
        code: payload?.code || payload?.error,
        details: payload,
      });
    }
    return payload;
  }

  getFrames({ sort = "hot", query, signal } = {}) {
    return this.request("/api/play/frames", { query: { sort, q: query }, signal });
  }
  getFrame(id, options = {}) {
    return this.request(`/api/play/frame/${encodeURIComponent(String(id))}`, options);
  }
  getNfts({ offset, limit, filter, query, owner, signal } = {}) {
    return this.request("/api/play/nfts", { query: { offset, limit, filter, q: query, owner }, signal });
  }
  getNft(id, options = {}) {
    return this.request(`/api/play/nfts/${encodeURIComponent(String(id))}`, options);
  }
  getNftBounty(options = {}) {
    return this.request("/api/play/nfts/bounty", options);
  }
  getFramesLeaderboard(query, options = {}) {
    return this.request("/api/play/leaderboard", { ...options, query });
  }
  getNftLeaderboard(query, options = {}) {
    return this.request("/api/play/nfts/leaderboard", { ...options, query });
  }
  getMarketsLeaderboard(query, options = {}) {
    return this.request("/api/markets/leaderboard", { ...options, query });
  }
}
