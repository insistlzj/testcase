import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const context = {};
context.window = context;
runInNewContext(readFileSync(new URL('../assets/mock.js', import.meta.url), 'utf8'), context);
const mock = context.window.LUMA_MOCK;

assert.equal(mock.systemNotifications.filter((item) => item.unread).length, 4);
assert.equal(mock.interactionNotifications.recipient.filter((item) => item.unread).length, 2);
assert.equal(mock.liveNotifications.filter((item) => item.unread).length, 1);
assert.equal(mock.guildPortal.joinApplications.filter((item) => item.status === 'pending').length, 2);
assert.equal(mock.guildPortal.leaveApplications.filter((item) => item.status === 'pending').length, 3);
assert.deepEqual(Array.from(mock.directConversations, (item) => item.key), ['sari', 'budi']);
assert.deepEqual(Array.from(mock.fanGroupConversations, (item) => item.key), ['sari', 'maya']);
assert(mock.systemNotifications.every((item) => item.target || item.id.startsWith('report-') || item.id === 'system-campaign'));
const notices = Object.fromEntries(mock.systemNotifications.map((item) => [item.id, item]));
assert.equal(notices['system-campaign'].content, '独立日庆典活动已开启，完成任务可领取限定奖励。');
assert.equal(notices['system-campaign'].target, undefined);
assert(notices['guild-removed'].time < notices['join-guild-rejected'].time);
assert(notices['join-expired'].time < notices['join-approved'].time);
assert(notices['host-warning'].time < notices['host-closed'].time);
assert(notices['host-permission-closed'].time < notices['leave-approved'].time);
assert(mock.liveNotifications.filter((item) => item.live).every((item) => item.hostKey && item.sessionId));
console.log('Message prototype data and routes OK');
