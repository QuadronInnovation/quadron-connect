import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const MCP_JSON = fileURLToPath(new URL('../../.mcp.json', import.meta.url));
const raw = readFileSync(MCP_JSON, 'utf8');
const config = JSON.parse(raw);

test('.mcp.json declares exactly one server, named quadron', () => {
  assert.equal(typeof config.mcpServers, 'object');
  assert.deepEqual(Object.keys(config.mcpServers), ['quadron']);
});

test('the quadron server is HTTP at the production URL with no headers or env', () => {
  const s = config.mcpServers.quadron;
  assert.equal(s.type, 'http');
  assert.equal(s.url, 'https://mcp.quadron.tech/mcp');
  assert.ok(!('headers' in s), 'no headers');
  assert.ok(!('env' in s), 'no env');
});

test('the connector URL is not a staging one', () => {
  assert.ok(!/staging/i.test(config.mcpServers.quadron.url));
  assert.ok(!/staging/i.test(raw));
});
