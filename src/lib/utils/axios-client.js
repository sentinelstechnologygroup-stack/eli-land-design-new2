// src/lib/utils/axios-client.js
// Minimal createAxiosClient replacement (uses fetch and returns axios-like promises)

function buildUrl(baseURL, url) {
  if (!url) return baseURL || '';
  if (/^https?:\/\//.test(url)) return url;
  if (!baseURL) return url;
  return `${baseURL.replace(/\/$/, '')}/${url.replace(/^\//, '')}`;
}
async function parseJsonSafe(res) { try { return await res.json(); } catch(e) { return null; } }

export function createAxiosClient({ baseURL = '', headers = {}, token = null } = {}) {
  const defaultHeaders = Object.assign({}, headers);
  if (token) defaultHeaders['Authorization'] = `Bearer ${token}`;

  async function request(method, url, data = null, opts = {}) {
    const finalUrl = buildUrl(baseURL, url);
    const finalHeaders = Object.assign({}, defaultHeaders, opts.headers || {});
    const fetchOpts = { method: method.toUpperCase(), headers: Object.assign({}, finalHeaders) };
    if (data != null && method.toLowerCase() !== 'get') {
      if (!fetchOpts.headers['Content-Type']) fetchOpts.headers['Content-Type'] = 'application/json';
      fetchOpts.body = typeof data === 'string' ? data : JSON.stringify(data);
    }
    const res = await fetch(finalUrl, fetchOpts);
    const body = await parseJsonSafe(res);
    if (!res.ok) {
      const err = new Error(`HTTP ${res.status}`);
      err.status = res.status;
      err.data = body;
      throw err;
    }
    return { data: body, status: res.status, headers: res.headers };
  }

  return {
    get: (u, opts) => request('get', u, null, opts).then(r => r.data),
    post: (u, d, opts) => request('post', u, d, opts).then(r => r.data),
    put: (u, d, opts) => request('put', u, d, opts).then(r => r.data),
    delete: (u, opts) => request('delete', u, null, opts).then(r => r.data),
    request
  };
}

export default createAxiosClient;
