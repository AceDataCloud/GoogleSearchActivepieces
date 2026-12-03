const assert = require('node:assert/strict');
const test = require('node:test');
const pkg = require('../package.json');
const piece = require('..').googleSearch;
const transport = require('../dist/src/lib/secure-http').httpClient;
const template = require('../examples/google-search-quickstart.json');

const auth = { secret_text: 'offline-fixture' };
const actions = piece.actions();

test('the published entry point exposes matching native actions and a credential-free flow', () => {
  const view = piece.metadata();
  assert.equal(view.displayName, 'Google Search');
  assert.equal(view.minimumSupportedRelease, '0.94.0');
  assert.match(JSON.stringify(view.auth), /utm_source=activepieces/);
  const names = [];
  for (let step = template.flows[0].trigger.nextAction; step; step = step.nextAction) {
    const { pieceName, pieceVersion, actionName, input, errorHandlingOptions } = step.settings;
    assert.equal(pieceName, pkg.name);
    assert.equal(pieceVersion, pkg.version);
    assert.equal(input.auth, '');
    assert.equal(errorHandlingOptions.retryOnFailure.value, false);
    names.push(actionName);
  }
  assert.deepEqual(Object.keys(view.actions).sort(), names.sort());
});

test('Google Search posts validated fields and returns the structured synchronous response', async (t) => {
  const response = { organic: [{ title: 'Activepieces', link: 'https://example.test' }] };
  const send = t.mock.method(transport, 'sendRequest', async () => ({ body: response }));
  const result = await actions.search_google.run({ auth, propsValue: { query: '  Activepieces ' } });
  assert.deepEqual(result, response);
  assert.equal(send.mock.callCount(), 1);
  const [request] = send.mock.calls[0].arguments;
  assert.equal(request.method, 'POST');
  assert.equal(request.url, 'https://api.acedata.cloud/serp/google');
  assert.equal(request.headers.Authorization, 'Bearer offline-fixture');
  assert.deepEqual(request.body, { query: 'Activepieces', type: 'search', number: 10, page: 1 });
  await actions.search_google.run({
    auth, propsValue: { query: 'sailing', type: 'images', number: 3, page: 2, country: 'GB', language: 'en', range: 'w', imageSize: 'large' },
  });
  assert.deepEqual(send.mock.calls[1].arguments[0].body, {
    query: 'sailing', type: 'images', number: 3, page: 2, country: 'GB', language: 'en', range: 'w', image_size: 'large',
  });
});

test('a valid search with no matches returns the empty result rather than failing', async (t) => {
  t.mock.method(transport, 'sendRequest', async () => ({ body: { organic: [] } }));
  const result = await actions.search_google.run({ auth, propsValue: { query: 'no matches' } });
  assert.deepEqual(result, { organic: [] });
});

test('invalid input never reaches the API and synchronous failures do not leak the response', async (t) => {
  const send = t.mock.method(transport, 'sendRequest', async () => ({ body: { error: 'private error text' } }));
  for (const propsValue of [{ query: ' ' }, { query: 'a', page: 0 }, { query: 'a', number: 1.5 },
    { query: 'a', type: 'search', imageSize: 'large' }, { query: 'a', type: 'invalid' }]) {
    await assert.rejects(actions.search_google.run({ auth, propsValue }));
  }
  assert.equal(send.mock.callCount(), 0);
  await assert.rejects(actions.search_google.run({ auth, propsValue: { query: 'a' } }), /^Error: Ace Data Cloud did not return valid search results\.$/);
  assert.equal(send.mock.callCount(), 1);
});
