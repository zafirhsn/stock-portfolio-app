/**
 * Fetches a URL and resolves with the response body as text. Rejects on non-2xx
 * responses, like request-promise-native did, so callers' error handling is unchanged.
 * @module
 * @function
 * @param {string} url
 * @returns {Promise<string>} Response body
 * @throws {Object} { status, msg } for non-2xx responses
 */
module.exports = async (url) => {
  const res = await fetch(url);
  const body = await res.text();
  if (!res.ok) {
    throw { status: res.status, msg: body };
  }
  return body;
}
