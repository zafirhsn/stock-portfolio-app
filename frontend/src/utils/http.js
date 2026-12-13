// Small fetch wrapper that replaces vue-resource. It resolves with { status, body },
// where body is parsed JSON for JSON responses and text otherwise (the backend sends
// plain-text messages such as "OK" or "Incorrect password"), and it rejects on
// non-2xx responses, as vue-resource did.

const BACKEND_URL = import.meta.env.VUE_APP_BACKEND_URL;

async function request(method, path, { data, token } = {}) {
  const headers = {};
  if (data !== undefined) headers['Content-Type'] = 'application/json';
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${BACKEND_URL}${path}`, {
    method,
    headers,
    body: data !== undefined ? JSON.stringify(data) : undefined,
  });

  const isJson = (res.headers.get('content-type') || '').includes('application/json');
  const body = isJson ? await res.json() : await res.text();
  const result = { status: res.status, body };
  if (!res.ok) throw result;
  return result;
}

export default {
  get: (path, options) => request('GET', path, options),
  post: (path, data, options = {}) => request('POST', path, { ...options, data }),
};
