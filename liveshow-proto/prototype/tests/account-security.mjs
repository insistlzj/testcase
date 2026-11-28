import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { runInNewContext, Script } from 'node:vm';

const root = new URL('../', import.meta.url);
const context = { URLSearchParams, setTimeout, clearTimeout, setInterval, clearInterval };
context.window = context;
context.parent = context;
context.document = { body: { dataset: {} }, querySelector: () => null, addEventListener() {} };
runInNewContext(readFileSync(new URL('assets/mock.js', root), 'utf8'), context);
runInNewContext(readFileSync(new URL('assets/account-security.js', root), 'utf8'), context);
await context.AccountSecurity.ready;
const account = context.AccountSecurity;
account.scenario('tiktok');
assert.equal(account.count(), 1, 'TikTok alone must remain the last login method');
assert.equal(account.state.hasPassword, false);
account.scenario('default');
assert.equal(account.count(), 3);
assert.equal(account.verificationContacts({ kind: 'phone', mode: 'bind' }).length, 0, 'Binding a phone must not require existing email verification');
assert.equal(account.verificationContacts({ kind: 'email', mode: 'bind' }).length, 0, 'Binding an email must not require existing phone verification');
assert.equal(account.verificationContacts({ kind: 'phone', mode: 'change' }).join(','), 'phone');
assert.equal(account.verificationContacts({ kind: 'email', mode: 'change' }).join(','), 'email');
account.state.phone.nextChangeAt = Date.now() + 30 * 86400000;
assert.equal(account.locked('phone'), true);
assert.equal(account.locked('email'), false, 'Email and phone have independent cooldowns');
account.state.phone.nextChangeAt = Date.now() - 1;
assert.equal(account.locked('phone'), false);
account.scenario('phone');
assert.equal(account.count(), 1, 'A password must not count as a separate login method');
assert.equal(account.verificationContacts({ kind: 'email', mode: 'change' }).length, 0, 'Phone cannot replace the original email verification');
account.scenario('email');
assert.equal(account.verificationContacts({ kind: 'phone', mode: 'change' }).length, 0, 'Email cannot replace the original phone verification');

for (const file of ['settings', 'account-phone', 'account-email', 'account-security-verify', 'account-password-set', 'account-password-change', 'account-password-reset']) {
  const url = new URL(`pages/user/profile/${file}.html`, root);
  const html = readFileSync(url, 'utf8');
  for (const [, script] of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)) new Script(script, { filename: file });
  for (const [, target] of html.matchAll(/(?:src|href)="([^"?#]+)(?:[?#][^"]*)?"/g)) {
    if (!/^https?:/.test(target)) assert(existsSync(new URL(target, url)), `${file}: missing ${target}`);
  }
}
console.log('Account login safeguards, cooldowns, scripts and links OK');
