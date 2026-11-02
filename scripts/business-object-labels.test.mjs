import assert from 'node:assert/strict';
import {replaceBusinessLabels as rename} from './business-object-labels.mjs';
const map={U1:{名称:'用户1'},U2:{名称:'用户2'},G:{名称:'礼物'},P:{名称:'礼物单价'}};
assert.equal(rename('用户U1给U2赠送礼物G，价格P金币',map),'用户1给用户2赠送礼物，价格礼物单价金币');
assert.equal(rename('ID100 AdminU1 U123 Ab123456 A.png work/a/U1.json JPG USD',map),'ID100 AdminU1 U123 Ab123456 A.png work/a/U1.json JPG USD');
assert.equal(rename('用户（数据别名：U1）已登录',map),'用户1已登录');
assert.equal(rename('U1与U2不同，U1仍关注U2',map),'用户1与用户2不同，用户1仍关注用户2');
console.log('business-object-labels: 4 checks passed');
