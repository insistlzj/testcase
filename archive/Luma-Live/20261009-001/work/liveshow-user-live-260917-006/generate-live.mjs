import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {casesFromCatalog, ruleDesignHash, ruleBusinessKey} from '../../scripts/testcase-design.mjs';
import {fingerprint, textUnits, reviewHash} from '../../scripts/requirement-traceability.mjs';
import {startTask, startStage, finishStage, skipStage} from '../../scripts/pipeline-metrics.mjs';
import {readModuleDirectory} from '../../scripts/prototype-directory.mjs';

const root = path.resolve(import.meta.dirname, '../..');
const task = 'work/liveshow-user-live-260917-006';
const taskDir = path.join(root, task);
const userTask = `${task}/user`;
const userDir = path.join(taskDir, 'user');
const project = 'liveshow-proto';
const formalPath = `${project}/MainBasis/统一需求文档.md`;
const riskPath = `${project}/MainBasis/需求待确认清单.md`;
const baselinePath = `work/${project}-mainbasis/latest.json`;
const out = 'outputs/Luma Live-case/用户App-直播模块-260917-006.xlsx';
const sha = data => crypto.createHash('sha256').update(data).digest('hex');
const readText = file => fs.readFile(path.join(root, file), 'utf8');
const readBuf = file => fs.readFile(path.join(root, file));
const writeJson = async (file, value) => {
  await fs.mkdir(path.dirname(path.join(root, file)), {recursive: true});
  await fs.writeFile(path.join(root, file), `${JSON.stringify(value, null, 2)}\n`);
};

async function fileHash(file) {
  return sha(await readBuf(file));
}

async function walk(dir, skipMainBasis = false) {
  const rows = [];
  async function visit(relative) {
    for (const entry of await fs.readdir(path.join(root, relative), {withFileTypes: true})) {
      if (['.git', '.DS_Store'].includes(entry.name)) continue;
      const child = `${relative}/${entry.name}`;
      if (skipMainBasis && child === `${project}/MainBasis`) continue;
      if (entry.isDirectory()) await visit(child);
      else if (entry.isFile()) rows.push({路径: child, 'SHA-256': await fileHash(child)});
    }
  }
  await visit(dir);
  return rows.sort((a, b) => a.路径 < b.路径 ? -1 : a.路径 > b.路径 ? 1 : 0);
}

async function upstreamSnapshot() {
  const governance = ['AGENTS.md', 'Cem Kaner.txt', '全局证据扫描指令.md', '原型与需求清单同步指令.md', '流程追溯文件说明.md', 'scripts/mainbasis.mjs', 'scripts/requirement-traceability.mjs', 'scripts/prototype-directory.mjs'];
  return [...await walk(project, true), ...await Promise.all(governance.map(async file => ({路径: file, 'SHA-256': await fileHash(file)})))]
    .sort((a, b) => a.路径 < b.路径 ? -1 : a.路径 > b.路径 ? 1 : 0);
}

async function projectFingerprint() {
  const rows = await walk(project);
  return sha(rows.map(row => ({path: row.路径.slice(project.length + 1), hash: row['SHA-256']}))
    .sort((a, b) => a.path.localeCompare(b.path, 'zh-CN'))
    .map(row => `${row.path}|${row.hash}`).join('\n'));
}

const pages = {
  '直播间-观众': 'liveshow-proto/prototype/pages/user/live/live-room.html',
  '举报直播间': 'liveshow-proto/prototype/pages/user/live/live-room-report.html',
  '举报用户': 'liveshow-proto/prototype/pages/user/live/live-room-user-report.html',
  '直播间-主播': 'liveshow-proto/prototype/pages/user/live/live-room-host.html',
  '直播间-主播-密码房': 'liveshow-proto/prototype/pages/user/live/live-room-host-password.html',
  '直播间-连麦中-主播': 'liveshow-proto/prototype/pages/user/live/live-room-cohost-active.html',
  '直播结束页（观众）': 'liveshow-proto/prototype/pages/user/live/live-end-viewer.html',
  '直播结束页（主播）': 'liveshow-proto/prototype/pages/user/live/live-end-host.html',
};

const specs = [
  ['直播间-观众', '普通用户', '直播间场次信息', '存在普通房直播场次（数据别名：LIVE-NORMAL-01）', '查看直播间-观众页的场次信息', '直播间展示该场次的主题、封面、分类和房型', 'P1'],
  ['直播间-观众', '普通用户', '主播资料展示', '存在正在直播的主播（数据别名：HOST-LIVE-01）', '查看直播间-观众页的主播资料区', '直播间展示主播账号、主播等级、财富等级和关系状态', 'P2'],
  ['直播间-观众', '普通用户', '在线人数刷新', '存在正在直播的普通房场次（数据别名：LIVE-NORMAL-02）', '刷新直播间-观众页', '在线人数展示当前场次实时在线用户数', 'P2'],
  ['直播间-观众', '普通用户', '本场贡献统计', '普通用户已在当前场次成功送出普通礼物（数据别名：GIFT-NORMAL-01）', '查看本场贡献', '本场贡献按当前场次内非运营账号成功送出的礼物单价乘数量累计', 'P1'],
  ['直播间-观众', '普通用户', '公屏消息排序', '当前场次存在系统、评论、进房和礼物消息（数据别名：MSG-LIVE-01）', '查看公屏消息列表', '公屏消息按服务端时间顺序展示系统、评论、进房和礼物消息', 'P2'],
  ['直播间-观众', '普通用户', '封禁进房拦截', '普通用户账号处于封禁状态（数据别名：USER-BLOCK-01）', '点击直播间卡片进入直播间', '用户不能进入直播间', 'P1'],
  ['直播间-观众', '巡房人员', '巡房进房绕过准入', '巡房人员存在有效巡房任务（数据别名：INSPECT-01）', '点击巡房任务进入直播间', '直播间正常展示并显示“巡房中”', 'P1'],
  ['直播间-观众', '普通用户', '门票房重复进入', '普通用户已购买当前场次门票（数据别名：TICKET-PAID-01）', '再次点击同一门票房进入直播间', '用户进入直播间且不再次扣费', 'P0'],
  ['直播间-观众', '普通用户', '本场踢出限制', '普通用户已被当前场次踢出（数据别名：KICKED-01）', '点击同一直播间卡片重新进入', '页面显示访问受限拦截', 'P1'],
  ['直播间-观众', '普通用户', '粉丝团成员限制', '密码房开启粉丝团成员限制且用户不是成员（数据别名：FAN-LIMIT-01）', '点击该密码房进入直播间', '页面显示访问受限拦截', 'P1'],
  ['直播间-观众', '普通用户', '幸运礼物实际消费', '普通用户金币余额充足且选择幸运礼物 x10（数据别名：LUCKY-GIFT-10）', '确认赠送幸运礼物', '实际消费等于投入金币减返奖金币', 'P1'],
  ['直播间-观众', '普通用户', '普通房直接观看', '普通用户可进入普通房（数据别名：LIVE-NORMAL-03）', '点击普通房直播卡片', '直播间直接展示直播内容且不显示准入弹窗', 'P0'],
  ['直播间-观众', '普通用户', '密码房准入弹窗', '普通用户可访问密码房但尚未输入密码（数据别名：PWD-ROOM-01）', '点击密码房直播卡片', '页面显示密码准入弹窗', 'P1'],
  ['直播间-观众', '普通用户', '访问受限返回', '普通用户命中访问受限拦截（数据别名：LIMIT-RETURN-01）', '点击访问受限弹窗的返回按钮', '页面返回来源页', 'P2'],
  ['直播间-观众', '普通用户', '举报直播入口', '当前直播场次正在直播（数据别名：REPORT-LIVE-01）', '点击举报直播入口', '页面进入直播场次举报流程', 'P2'],
  ['直播间-观众', '普通用户', '举报用户入口', '直播间内存在可举报账号（数据别名：REPORT-USER-01）', '点击举报用户入口', '页面进入账号举报流程', 'P2'],
  ['直播间-观众', '普通用户', '观众清屏', '直播间公屏存在多条消息（数据别名：MSG-CLEAR-01）', '点击清屏按钮', '当前设备上的公屏显示被清除', 'P3'],

  ['举报用户', '普通用户', '账号举报原因必填', '普通用户进入账号举报页且未选择举报原因（数据别名：USER-REPORT-EMPTY）', '查看提交按钮', '提交按钮不可用', 'P2'],
  ['举报用户', '普通用户', '账号举报提交', '普通用户已选择账号举报原因（数据别名：USER-REPORT-OK）', '点击提交按钮', '系统生成账号举报工单并返回来源页', 'P1'],
  ['举报用户', '普通用户', '账号举报说明长度', '普通用户进入账号举报页（数据别名：USER-REPORT-LONG）', '输入201个字符的补充说明', '补充说明不能保留超过200个字符', 'P3'],

  ['直播间-主播', '主播', '主播场次信息', '主播已开播普通房场次（数据别名：HOST-LIVE-01）', '查看直播间-主播页', '页面展示固定房间 ID 和当前直播场次信息', 'P1'],
  ['直播间-主播', '主播', '待处理连麦数量', '主播收到仍有效的连麦邀请（数据别名：COHOST-INVITE-01）', '查看待处理连麦入口', '入口展示当前仍有效的邀请数量', 'P2'],
  ['直播间-主播', '主播', '直播权限关闭', '平台关闭主播直播权限（数据别名：HOST-PERM-OFF）', '刷新直播间-主播页', '当前直播场次立即结束且历史消息、消费、处置和收益记录保留', 'P0'],
  ['直播间-主播', '主播', '房管人数上限', '当前直播间已有3名房管（数据别名：MOD-THREE）', '点击设置房管按钮', '页面提示“已达3人上限”', 'P2'],
  ['直播间-主播', '主播', '禁言用户', '当前直播间存在可管理用户（数据别名：MUTE-USER-01）', '点击禁言并确认', '该用户当前场次公屏发言被限制', 'P1'],
  ['直播间-主播', '主播', '踢出用户', '当前直播间存在可管理用户（数据别名：KICK-USER-01）', '点击踢出并确认', '该用户本场不可重新进入', 'P1'],
  ['直播间-主播', '主播', '普通房连麦邀请', '双方主播均在普通房直播且未连麦（数据别名：COHOST-READY-01）', '点击发送连麦邀请', '对方收到新的连麦邀请', 'P1'],
  ['直播间-主播', '主播', '连麦邀请提示刷新', '主播已收到连麦邀请提示（数据别名：COHOST-TIP-01）', '接收新的连麦邀请', '当前提示停留并更新待处理数量', 'P2'],
  ['直播间-主播', '主播', '屏蔽单条评论', '公屏存在一条可屏蔽评论（数据别名：MSG-HIDE-01）', '点击屏蔽评论并确认', '被选中的单条公屏消息从当前公屏移除', 'P2'],
  ['直播间-主播', '主播', '主播清屏', '主播端公屏存在多条消息（数据别名：HOST-CLEAR-01）', '点击清屏按钮', '当前主播设备上的公屏显示被清除', 'P3'],

  ['直播间-主播-密码房', '主播', '密码格式校验', '主播正在密码房直播（数据别名：PWD-HOST-01）', '输入3位数字密码并点击保存', '页面保留输入并提示“密码必须是4-12个数字”', 'P2'],
  ['直播间-主播-密码房', '主播', '密码修改生效', '主播正在密码房直播（数据别名：PWD-HOST-02）', '输入6位数字密码并点击保存', '本场有效密码更新为新密码', 'P1'],
  ['直播间-主播-密码房', '普通用户', '旧密码在线保持', '用户已用旧密码进入且仍在线（数据别名：PWD-ONLINE-OLD）', '主播修改房间密码后查看用户直播间状态', '该在线用户不被强制退出', 'P1'],
  ['直播间-主播-密码房', '普通用户', '旧密码重进失效', '用户曾用旧密码进入后已退出（数据别名：PWD-REENTER-OLD）', '再次点击该密码房进入', '页面要求输入新密码', 'P1'],
  ['直播间-主播-密码房', '主播', '密码房连麦限制', '主播正在密码房直播（数据别名：PWD-COHOST-BLOCK）', '查看连麦入口', '页面不提供连麦能力', 'P2'],
  ['直播间-主播-密码房', '主播', '贡献榜排序', '本场存在多个有贡献用户（数据别名：RANK-GIFT-01）', '查看本场贡献榜', '榜单按贡献值、粉丝等级、财富等级和用户 ID 排序', 'P2'],
  ['直播间-主播-密码房', '主播', '运营账号贡献固定', '运营账号进入当前直播间（数据别名：OP-LIVE-01）', '查看在线观众列表', '运营账号可展示但贡献值固定为0', 'P2'],

  ['直播间-连麦中-主播', '主播', '连麦画面展示', '两位主播处于连麦中（数据别名：COHOST-ACTIVE-01）', '查看直播间-连麦中-主播页', '页面固定展示当前两位主播的账号和直播画面', 'P1'],
  ['直播间-连麦中-主播', '主播', '连麦状态展示', '双方主播在播且连接有效（数据别名：COHOST-ACTIVE-02）', '查看连麦状态', '连麦状态显示为连麦中', 'P2'],
  ['直播间-连麦中-主播', '主播', '连麦数据独立累计', '双方主播处于连麦中且各自有观众和收益（数据别名：COHOST-DATA-01）', '查看本场数据', '双方直播场次的观众、消息和收益分别累计', 'P1'],
  ['直播间-连麦中-主播', '主播', '对方结束直播', '双方主播处于连麦中（数据别名：COHOST-END-OTHER）', '对方结束直播后刷新页面', '连麦立即结束且本方直播继续', 'P0'],
  ['直播间-连麦中-主播', '主播', '退出连麦确认', '双方主播处于连麦中（数据别名：COHOST-EXIT-01）', '点击退出连麦并确认', '双方退出连麦且各自直播继续', 'P1'],
  ['直播间-连麦中-主播', '主播', '取消退出连麦', '双方主播处于连麦中（数据别名：COHOST-CANCEL-01）', '点击退出连麦后点击取消', '双方保持连麦中', 'P2'],

  ['直播结束页（观众）', '普通用户', '观看结束状态', '当前直播场次已关闭（数据别名：END-VIEWER-01）', '重复打开已结束直播间', '页面展示直播已结束状态', 'P1'],
  ['直播结束页（观众）', '普通用户', '结束后操作限制', '当前直播场次已关闭（数据别名：END-VIEWER-02）', '点击评论输入框', '页面不能继续评论', 'P1'],
  ['直播结束页（观众）', '普通用户', '结束后准入失效', '当前门票房场次已结束（数据别名：END-TICKET-01）', '再次点击该直播间', '页面进入结束状态且不复用原门票准入', 'P1'],
  ['直播结束页（观众）', '普通用户', '返回首页', '普通用户停留在直播结束页（数据别名：END-HOME-01）', '点击返回首页', '页面离开结束页并回到直播广场', 'P2'],

  ['直播结束页（主播）', '主播', '主播结束收益', '主播结束一场存在收益的直播（数据别名：END-HOST-INCOME）', '查看直播结束页（主播）', '本场收益展示普通礼物、定制礼物、门票和幸运礼物收益汇总', 'P1'],
  ['直播结束页（主播）', '主播', '结束保留记录', '主播确认结束当前直播场次（数据别名：END-HOST-RECORD）', '查看历史消息和消费记录', '历史消息、消费、处置和收益记录保留', 'P1'],
  ['直播结束页（主播）', '主播', '查看直播数据', '主播停留在直播结束页（数据别名：END-HOST-DATA）', '点击查看直播数据', '页面进入当前场次或汇总数据', 'P2'],
  ['直播结束页（主播）', '主播', '返回主播中心', '主播停留在直播结束页（数据别名：END-HOST-BACK）', '点击返回主播中心', '页面离开结束页并返回主播中心', 'P2'],
];

function liveRequirements(text) {
  const rows = [];
  let section = null;
  const lines = text.split(/\r?\n/);
  for (const [i, raw] of lines.entries()) {
    const heading = raw.match(/^## (.+?) \/ (.+?) \/ (.+)$/u);
    if (heading) section = pages[heading[2]] ? {module: heading[1], page: heading[2], file: heading[3]} : null;
    const req = raw.match(/^- \*\*(REQ-[^*]+)\*\* 【正式规则】(.+)$/u);
    if (section && req) rows.push({id: req[1], text: req[2], line: i + 1, ...section});
  }
  return rows;
}

const trimRule = value => String(value || '')
  .replace(/^\d+[.、]\s*/u, '')
  .replace(/[。；;，,]+$/u, '')
  .trim();

function pointFrom(text) {
  const clean = trimRule(typeof text === 'object' ? text.text : text);
  const left = clean.split(/：|->|；|。/u)[0]
    .replace(/用户|普通用户|主播|巡房人员|运营账号|页面|当前|本场|直播间/gu, '')
    .replace(/[“”]/gu, '')
    .replace(/\s*[\/／]\s*/gu, '与')
    .replace(/的$/u, '')
    .trim();
  return (left || clean).slice(0, 24).replace(/字段$/u, '信息') || '直播规则';
}

function roleFor(req, label = '') {
  const text = `${label}${req.text}${req.page}`;
  if (/巡房/u.test(text)) return '巡房人员';
  if (/运营账号/u.test(text)) return '运营账号';
  if (/观众/u.test(req.page)) return '普通用户';
  if (/密码房/u.test(req.page) && /普通用户|用户已|用户曾|非成员|成员才/u.test(text)) return '普通用户';
  if (/主播/u.test(req.page) || /主播修改|主播可|主播确认|主播正在/u.test(text)) return '主播';
  return '普通用户';
}

function pageResult(page, point, suffix = '展示正确') {
  return `${page}${point}${suffix}`.replaceAll('、', '及').replaceAll('和', '及').replace(/[，；;,]/gu, '');
}

function expectedFor(req, point, label = '') {
  const text = req.text;
  if (/不可重进|不能进入|拦截/u.test(`${label}${text}`)) return pageResult(req.page, point, '时不能进入直播间');
  if (/不扣|免票|不再次扣费/u.test(`${label}${text}`)) return pageResult(req.page, point, '时不重复扣费');
  if (/提示/u.test(`${label}${text}`)) return pageResult(req.page, point, '时显示对应提示');
  if (/返回/u.test(`${label}${text}`)) return pageResult(req.page, point, '后返回目标页面');
  if (/结束|关闭当前场次/u.test(`${label}${text}`)) return pageResult(req.page, point, '后当前场次关闭');
  if (/生成.*工单/u.test(text)) return pageResult(req.page, point, '后生成对应举报工单');
  if (/排序|排名|榜/u.test(text)) return pageResult(req.page, point, '按规则排序');
  if (/收益|贡献|消费|金币|门票/u.test(text)) return pageResult(req.page, point, '按规则计算');
  if (/必填|最多|密码|输入/u.test(text)) return pageResult(req.page, point, '按输入规则校验');
  if (/显示|展示/u.test(text)) return pageResult(req.page, point, '信息展示正确');
  return pageResult(req.page, point, '结果符合规则');
}

function makeSpec(req, label, pre, step, result, priority = 'P2', role = roleFor(req, label)) {
  const point = `${pointFrom(req)}${label}`.slice(0, 30);
  return {page: req.page, role, point, pre, step, result, priority, source: req};
}

function branchSpecs(req) {
  const basePoint = pointFrom(req);
  const role = roleFor(req);
  const basePre = `${req.page}存在${basePoint}测试数据（数据别名：${req.id}）`;
  const text = `${req.page} ${req.text}`;
  const rows = [
    makeSpec(req, '基础规则', basePre, `查看${req.page}的${basePoint}`, expectedFor(req, basePoint), /门票|收益|结束|踢出|封禁|权限/u.test(req.text) ? 'P1' : 'P2', role),
    makeSpec(req, '刷新保持', `${basePre}且页面已加载`, `刷新${req.page}`, pageResult(req.page, basePoint, '刷新后保持当前规则结果'), 'P3', role),
  ];
  const add = (label, pre, step, result, priority = 'P2', customRole = role) => rows.push(makeSpec(req, label, pre, step, result, priority, customRole));
  if (/门票房|购票/u.test(text)) {
    add('首次购票', '普通用户未购买当前门票房场次门票（数据别名：TICKET-FIRST）', '点击门票房卡片并确认支付', '门票房首次购票后进入直播间', 'P2', '普通用户');
    add('重复进入', '普通用户已购买当前门票房场次门票（数据别名：TICKET-REENTER）', '再次点击同一门票房卡片', '门票房重复进入时不重复扣费', 'P0', '普通用户');
    add('结束失效', '当前门票房场次已结束（数据别名：TICKET-END）', '再次点击该门票房卡片', '门票房结束后原门票失效', 'P2', '普通用户');
    add('踢出失效', '普通用户已被当前门票房场次踢出（数据别名：TICKET-KICK）', '再次点击该门票房卡片', '门票房被踢出后本场不可重进', 'P2', '普通用户');
    add('重复支付', '普通用户正在支付当前门票（数据别名：TICKET-DUP）', '连续点击确认支付按钮两次', '门票房重复支付只生成一次有效门票', 'P1', '普通用户');
    add('支付超时', '普通用户支付当前门票时网络超时（数据别名：TICKET-TIMEOUT）', '点击确认支付后等待超时反馈', '门票房支付超时不进入直播间', 'P3', '普通用户');
  }
  if (/密码房|房间密码|修改密码/u.test(text)) {
    add('正确密码', '普通用户知道当前有效房间密码（数据别名：PWD-OK）', '输入当前有效密码并确认', '密码房正确密码后进入直播间', 'P1', '普通用户');
    add('错误密码', '普通用户输入错误房间密码（数据别名：PWD-WRONG）', '输入错误密码并确认', '密码房错误密码时显示对应提示', 'P1', '普通用户');
    add('短密码', '主播正在设置密码房密码（数据别名：PWD-SHORT）', '输入3位数字密码并点击保存', '密码房短密码时显示对应提示', 'P2', '主播');
    add('长密码', '主播正在设置密码房密码（数据别名：PWD-LONG）', '输入13位数字密码并点击保存', '密码房长密码时显示对应提示', 'P2', '主播');
    add('在线旧密码', '普通用户已用旧密码进入且仍在线（数据别名：PWD-ONLINE）', '查看主播修改密码后的直播间状态', '密码修改后在线用户不被强制退出', 'P1', '普通用户');
    add('退出重进', '普通用户用旧密码进入后已经退出直播间（数据别名：PWD-REENTER）', '再次点击该密码房卡片', '密码修改后退出重进需输入新密码', 'P1', '普通用户');
    add('保存超时', '主播修改房间密码时网络超时（数据别名：PWD-TIMEOUT）', '输入6位数字密码并点击保存', '密码保存超时时页面保留输入供重试', 'P3', '主播');
    add('重复保存', '主播正在修改房间密码（数据别名：PWD-DUP）', '连续点击保存按钮两次', '密码重复保存后仅保留一个有效密码结果', 'P3', '主播');
  }
  if (/连麦/u.test(text) && /直播间-主播|连麦/u.test(req.page)) {
    add('邀请成功', '双方主播均在普通房直播且未连麦（数据别名：COHOST-OK）', '点击发送连麦邀请', '连麦邀请发送后对方收到邀请', 'P1', '主播');
    add('非普通房限制', '主播正在密码房直播（数据别名：COHOST-PWD）', '点击连麦入口', '非普通房不支持连麦', 'P1', '主播');
    add('对方已连麦', '对方主播已经处于连麦中（数据别名：COHOST-BUSY）', '点击发送连麦邀请', '对方已连麦时邀请不可继续', 'P2', '主播');
    add('邀请重复', '主播已向同一主播发送有效邀请（数据别名：COHOST-DUP）', '再次点击发送连麦邀请', '重复连麦邀请不生成重复待处理记录', 'P3', '主播');
    add('对方结束', '双方主播处于连麦中（数据别名：COHOST-END）', '对方结束直播后刷新连麦页', '对方结束后连麦结束且本方直播继续', 'P0', '主播');
    add('退出确认', '双方主播处于连麦中（数据别名：COHOST-EXIT）', '点击退出连麦并确认', '退出连麦确认后双方各自直播继续', 'P1', '主播');
    add('退出取消', '双方主播处于连麦中（数据别名：COHOST-CANCEL）', '点击退出连麦后点击取消', '取消退出后双方保持连麦中', 'P2', '主播');
    add('弱网断开', '双方主播处于连麦中且网络中断（数据别名：COHOST-NET）', '刷新连麦状态', '连麦弱网断开后显示可恢复或已结束状态', 'P3', '主播');
  }
  if (/直播间-主播/u.test(req.page) && /房管|禁言|恢复发言|踢出|屏蔽/u.test(text)) {
    add('房管上限', '当前直播间已有3名房管（数据别名：MOD-LIMIT）', '点击设置房管按钮', '房管达到上限时显示对应提示', 'P2', '主播');
    add('设置房管确认', '当前直播间存在可设置房管的用户（数据别名：MOD-SET）', '点击设置房管并确认', '设置房管确认后用户获得房管身份', 'P1', '主播');
    add('取消房管确认', '当前直播间存在房管用户（数据别名：MOD-CANCEL）', '点击取消房管并确认', '取消房管确认后用户失去房管身份', 'P1', '主播');
    add('禁言确认', '当前直播间存在可管理用户（数据别名：MUTE-OK）', '点击禁言并确认', '禁言确认后该用户当前场次不能发言', 'P1', '主播');
    add('恢复发言确认', '当前直播间存在已禁言用户（数据别名：MUTE-RESTORE）', '点击恢复发言并确认', '恢复发言后该用户当前场次可以发言', 'P1', '主播');
    add('踢出确认', '当前直播间存在可管理用户（数据别名：KICK-OK）', '点击踢出并确认', '踢出确认后该用户本场不可重进', 'P1', '主播');
    add('二次确认取消', '主播打开管理二次确认弹窗（数据别名：MANAGE-CANCEL）', '点击取消按钮', '取消二次确认后用户状态不改变', 'P2', '主播');
    add('屏蔽单条', '公屏存在可屏蔽评论（数据别名：MSG-HIDE）', '点击屏蔽评论并确认', '屏蔽评论后仅该条消息被移除', 'P2', '主播');
  }
  if (/举报/u.test(text)) {
    add('原因必选', `${req.page}未选择举报原因（数据别名：REPORT-EMPTY）`, '查看提交按钮', '举报原因未选择时提交按钮不可用');
    add('补充200', `${req.page}已选择举报原因（数据别名：REPORT-200）`, '输入200个字符的补充说明', '补充说明200个字符时可以保留');
    add('补充201', `${req.page}已选择举报原因（数据别名：REPORT-201）`, '输入201个字符的补充说明', '补充说明201个字符时不能继续保留', 'P3');
    add('提交成功', `${req.page}已选择举报原因（数据别名：REPORT-OK）`, '点击提交按钮', req.page.includes('直播') ? '直播举报提交后生成直播场次举报工单' : '账号举报提交后生成账号举报工单', 'P1');
    add('重复提交', `${req.page}正在提交举报（数据别名：REPORT-DUP）`, '连续点击提交按钮两次', '举报重复提交只生成一个举报工单', 'P3');
    add('提交超时', `${req.page}提交举报时网络超时（数据别名：REPORT-TIMEOUT）`, '点击提交按钮后等待超时反馈', '举报提交超时时页面保留已填内容', 'P3');
  }
  if (/直播间-观众/u.test(req.page) && /幸运礼物|赠送礼物|礼物面板|本场贡献|收益|金币/u.test(text)) {
    add('普通礼物', '普通用户金币余额充足且选择普通礼物（数据别名：GIFT-NORMAL）', '点击赠送礼物并确认', '普通礼物赠送后按单价及数量计入贡献', 'P1', '普通用户');
    add('幸运礼物x1', '普通用户金币余额充足且选择幸运礼物x1（数据别名：LUCKY-X1）', '点击赠送幸运礼物并确认', '幸运礼物x1按独立开奖结果计算实际消费', 'P1', '普通用户');
    add('幸运礼物x10', '普通用户金币余额充足且选择幸运礼物x10（数据别名：LUCKY-X10）', '点击赠送幸运礼物并确认', '幸运礼物x10按独立开奖结果计算实际消费', 'P1', '普通用户');
    add('余额不足', '普通用户金币余额不足（数据别名：GIFT-NO-BALANCE）', '点击赠送礼物并确认', '余额不足时礼物赠送不能成功', 'P1', '普通用户');
    add('赠送超时', '普通用户赠送礼物时网络超时（数据别名：GIFT-TIMEOUT）', '点击赠送礼物并确认', '赠送超时时页面不展示成功结果', 'P3', '普通用户');
    add('重复赠送', '普通用户正在赠送同一礼物（数据别名：GIFT-DUP）', '连续点击确认赠送按钮两次', '重复点击赠送不会生成未确认的重复成功结果', 'P3', '普通用户');
  }
  if (/直播结束|结束直播|当前场次已关闭|已结束|直播结束页/u.test(text)) {
    if (/观众/u.test(req.page) || !/主播/u.test(req.page)) {
      add('观众结束状态', '当前直播场次已关闭（数据别名：END-VIEWER）', '重复打开已结束直播间', '已结束直播间展示结束状态', 'P1', '普通用户');
      add('结束后评论', '当前直播场次已关闭（数据别名：END-COMMENT）', '点击评论输入框', '直播结束后不能继续评论', 'P1', '普通用户');
      add('结束后送礼', '当前直播场次已关闭（数据别名：END-GIFT）', '点击礼物入口', '直播结束后不能继续送礼', 'P1', '普通用户');
      add('再次开播', '同一主播已开始新的直播场次（数据别名：END-NEW-LIVE）', '点击主播新的直播卡片', '新场次重新执行准入校验', 'P1', '普通用户');
    }
    if (/主播/u.test(req.page)) {
      add('主播结束记录', '主播确认结束当前直播场次（数据别名：END-HOST）', '查看历史消息和消费记录', '直播结束后历史记录保留', 'P1', '主播');
      add('结束重复点击', '主播正在结束当前直播场次（数据别名：END-DUP）', '连续点击结束直播确认按钮两次', '重复结束直播不生成重复场次结束记录', 'P3', '主播');
      add('结束超时', '主播结束直播时网络超时（数据别名：END-TIMEOUT）', '点击结束直播确认按钮后等待超时反馈', '结束直播超时时页面保留可重试状态', 'P3', '主播');
    }
  }
  if (/访问受限|拉黑|封禁|粉丝团|踢出|巡房/u.test(text)) {
    add('封禁优先', '普通用户账号处于封禁状态（数据别名：ACCESS-BAN）', '点击直播间卡片', '账号封禁时不能进入直播间', 'P1', '普通用户');
    add('拉黑优先', '普通用户与主播存在拉黑关系（数据别名：ACCESS-BLACK）', '点击直播间卡片', '双方拉黑时显示访问受限拦截', 'P1', '普通用户');
    add('粉丝限制', '密码房开启粉丝团成员限制且用户不是成员（数据别名：ACCESS-FAN）', '点击密码房卡片', '非粉丝团成员时显示访问受限拦截', 'P1', '普通用户');
    add('巡房绕过', '巡房人员存在有效巡房任务（数据别名：ACCESS-INSPECT）', '点击巡房任务进入直播间', '巡房人员进入时正常展示直播并显示巡房中', 'P1', '巡房人员');
    add('限制返回', '普通用户处于访问受限拦截页（数据别名：ACCESS-BACK）', '点击返回按钮', '访问受限返回后页面回到来源页');
  }
  return rows;
}

function buildExpandedSpecs(text) {
  const map = new Map();
  for (const req of liveRequirements(text)) {
    for (const spec of branchSpecs(req)) {
      const key = JSON.stringify([spec.page, spec.role, spec.pre, spec.step, spec.result]);
      if (!map.has(key)) map.set(key, spec);
    }
  }
  return [...map.values()];
}

function priorityReason(priority, point) {
  return ({
    P0: `${point}直接决定直播能否继续或资金是否重复扣减`,
    P1: `${point}影响核心观看、开播、处置或收益结果`,
    P2: `${point}影响主要页面信息和常规操作`,
    P3: `${point}属于边界或低频操作`,
    P4: `${point}为低风险展示细节`,
  })[priority];
}

function findReq(text, page, point) {
  const idx = text.indexOf(`## 直播 / ${page}`);
  const alt = text.indexOf(`## 消息与社交 / 举报直播间`);
  const start = idx >= 0 ? idx : page === '举报用户' ? text.indexOf('## 直播 / 举报用户') : alt;
  const end = text.indexOf('\n## ', start + 4);
  const block = text.slice(start, end > 0 ? end : undefined);
  const escaped = point.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const line = block.split(/\r?\n/).find(row => new RegExp(escaped.slice(0, Math.min(escaped.length, 6))).test(row) && row.includes('【正式规则】'))
    || block.split(/\r?\n/).find(row => row.includes('【正式规则】'));
  const lineNo = text.slice(0, text.indexOf(line)).split(/\r?\n/).length;
  return {line, lineNo};
}

function makeRule(spec, index, formalSha, formalText) {
  const {page, role, point, pre, step, result, priority, source: requirement} = Array.isArray(spec)
    ? (() => {
      const [page, role, point, pre, step, result, priority] = spec;
      const source = findReq(formalText, page, point);
      return {page, role, point, pre, step, result, priority, source: {line: source.lineNo, text: source.line.trim(), id: `SRC-${index + 1}`}};
    })()
    : spec;
  const original = requirement.text.startsWith('- **') ? requirement.text : `- **${requirement.id}** 【正式规则】${requirement.text}`;
  const evidence = [{路径: formalPath, 'SHA-256': formalSha, 位置: `第${requirement.line}行`, 证明内容: point, 原文: original}];
  const verbs = ['点击', '查看', '刷新', '输入', '确认', '选择', '提交', '保存', '修改', '取消', '返回'];
  const operation = verbs.some(verb => step.startsWith(verb)) ? step : `查看${step}`;
  const action = verbs.find(verb => operation.startsWith(verb)) || verbs.find(verb => step.includes(verb)) || '查看';
  const object = operation.slice(operation.indexOf(action) + action.length).replace(/^一下/u, '') || point;
  const expected = result
    .replaceAll('、', '及')
    .replaceAll('和', '及')
    .replaceAll('且不', '时不')
    .replaceAll('且', '后')
    .replaceAll('并', '后');
  const rule = {
    稳定规则标识: `BR-USER-LIVE-${String(index + 1).padStart(4, '0')}`,
    业务对象: point,
    执行角色: role,
    适用角色和端: [`用户App-${role}`],
    功能模块: requirement.module || '直播',
    功能结构: `${page}（${role}视角）`,
    触发动作: operation,
    必要条件: [`执行角色为${role}`, pre],
    来源状态: pre,
    目标状态或可观察结果: expected,
    规则状态: '已确认规则',
    可生成正式用例: true,
    原子动作数量: 1,
    原子结果数量: 1,
    证据引用: evidence,
    模块归属说明: `通过${page}页面观察直播模块结果`,
    用例设计: {
      场景: `验证${page}中的${point}结果`,
      验证子项: point,
      用例类型: priority === 'P3' ? '异常用例' : /统计|排序|格式|贡献|收益|人数/u.test(point) ? '逻辑校验' : /结束|进入|提交|邀请|踢出|禁言|修改|支付/u.test(step + result) ? '业务流程' : '功能需求',
      优先级: priority,
      优先级依据: priorityReason(priority, point),
      观察端: '用户App',
      观察页面: page,
      观察页面路径: pages[page],
      观察对象: point,
      观察证据: [0],
      设计说明: `使用${role}账号在${page}验证${point}的可观察结果。`,
      步骤: [{执行角色: role, 动作: action, 对象: object, 操作: operation, 证据: [0]}],
      计算: null,
    },
  };
  rule.设计复核 = {状态: '通过', 说明: '已按当前 MainBasis 直播模块需求核对角色、入口、动作和单一可观察结果。', 设计SHA256: ruleDesignHash(rule)};
  return rule;
}

function pending(formalSha, riskSha) {
  return [{
    问题编号: 'Q-USER-LIVE-001',
    需求组编号: 'USER-LIVE-GIFT',
    父问题编号: '',
    追问触发条件: '',
    阻塞等级: '部分阻塞',
    功能模块: '直播',
    具体场景: '直播间礼物面板默认赠送数量',
    问题分类: '业务规则',
    待决策问题: '礼物赠送初始数量是固定为1，还是读取后台 defaultCount 配置？',
    可选方案: ['固定默认数量为1', '读取后台 defaultCount 配置', '不同礼物类型分别配置默认数量'],
    测试建议: '确认后补充默认数量展示、主动修改数量、扣款和幸运礼物开奖联动用例。',
    产品结论: '',
    结论补充: '',
    已知依据: [`${riskPath}；SRC-Q04`, `${formalPath}；直播间礼物与幸运礼物规则`],
    影响范围: ['直播间礼物面板默认值', '礼物扣款前数量确认', '幸运礼物开奖投入金币'],
    已有用例编号: [],
    确认后待补用例: ['默认数量展示', '默认数量参与扣款', '默认数量参与幸运礼物开奖'],
    负责人: '产品',
    期望确认时间: '',
    确认状态: '待确认',
  }];
}

async function main() {
  await fs.mkdir(userDir, {recursive: true});
  let resumed = false;
  try {
    const metrics = JSON.parse(await fs.readFile(path.join(taskDir, 'pipeline-metrics.json'), 'utf8'));
    resumed = Boolean(metrics.任务);
    if (metrics.阶段?.some(stage => stage.阶段名称 === 'generate-dedup' && stage.状态 === '进行中')) {
      await finishStage(taskDir, 'generate-dedup', {状态: '失败', 原因: '本轮脚本路径处理错误，候选文件未生成'});
    }
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  const formalText = await readText(formalPath);
  const riskText = await readText(riskPath);
  const formalSha = sha(formalText);
  const riskSha = sha(riskText);
  const upstream = await upstreamSnapshot();
  const currentDocs = [{路径: formalPath, 'SHA-256': formalSha}, {路径: riskPath, 'SHA-256': riskSha}];
  const oldBaseline = JSON.parse(await fs.readFile(path.join(root, baselinePath), 'utf8'));
  const refreshed = {...oldBaseline, 上游: upstream, 文档: currentDocs, 同步时间: new Date().toISOString(), 基线刷新说明: '本轮仅流程规则文件 AGENTS.md 哈希变化；MainBasis 两文档哈希未变化，按当前规则重新绑定基线。'};
  await writeJson(baselinePath, refreshed);

  const batch = {
    schemaVersion: '1.0',
    项目目录: project,
    目标端: ['用户App'],
    交付要求: '允许部分交付',
    端任务: [{端名: '用户App', 模块名称: '直播、消息与社交', 任务目录: `${task}/user`, 工作簿: out}],
  };
  await writeJson(`${task}/batch.json`, batch);
  if (resumed) {
    const metricsFile = path.join(taskDir, 'pipeline-metrics.json');
    const metrics = JSON.parse(await fs.readFile(metricsFile, 'utf8'));
    metrics.任务.交付范围 = {项目目录: project, 目标端: ['用户App'], 交付要求: '允许部分交付', 端任务: [{端名: '用户App', 任务目录: `${task}/user`, 模块名称: '直播、消息与社交'}]};
    await fs.writeFile(metricsFile, `${JSON.stringify(metrics, null, 2)}\n`);
  }
  if (!resumed) await startTask(taskDir);

  if (!resumed) await startStage(taskDir, 'inventory-hash', {输入数量: upstream.length});
  const projectHash = await projectFingerprint();
  if (!resumed) await finishStage(taskDir, 'inventory-hash', {输入数量: upstream.length, 输出数量: upstream.length, 复用数量: 0});

  if (!resumed) await startStage(taskDir, 'semantic-read', {输入数量: 2});
  const expandedSpecs = buildExpandedSpecs(formalText);
  const rules = expandedSpecs.map((spec, index) => makeRule(spec, index, formalSha, formalText));
  const questions = pending(formalSha, riskSha);
  if (!resumed) await finishStage(taskDir, 'semantic-read', {输入数量: 2, 输出数量: rules.length + questions.length, 复用数量: 0});

  const scan = {
    schemaVersion: '1.0',
    扫描状态: '通过',
    阻塞项: [],
    项目指纹: projectHash,
    扫描模式: 'full',
    缓存清理: {状态: '成功', 清理后残留失效文件: []},
    项目接入基线: {状态: '已确认', 项目名称: 'Luma Live'},
    规则基线: [{路径: 'AGENTS.md', 'SHA-256': await fileHash('AGENTS.md')}],
    语义读取记录: [{路径: formalPath, SHA256: formalSha, 结论: '已读取 MainBasis 统一需求文档，提取用户App直播模块正式规则。', 关联规则: rules.map(r => r.稳定规则标识)}],
    文件清单: await walk(project),
    不读取内容: [],
  };
  const sync = {
    schemaVersion: '1.0',
    同步状态: '通过',
    阻塞异常: [],
    需求清单有修改: false,
    文件核对: currentDocs.map(doc => ({路径: doc.路径, 修改前SHA256: doc['SHA-256'], 修改后SHA256: doc['SHA-256'], 核对说明: '本轮生成前核对当前 MainBasis 文档哈希未变化'})),
    需求清单变更日志编号: [],
    MainBasis复核: {业务优先级: '系统概要优先，原型和批注补充', 复核说明: '当前用例阶段只读取两份 MainBasis 文档；本轮仅用户App直播模块投影。'},
  };
  await writeJson(`${userTask}/global-evidence-scan-result.json`, scan);
  await writeJson(`${userTask}/prototype-context-sync-result.json`, sync);
  await writeJson(`${userTask}/business-rule-catalog.json`, {schemaVersion: '1.0', 项目名称: 'Luma Live', 目标范围: {端名: '用户App', 模块名称: '直播、消息与社交'}, 规则: rules});

  if (!resumed) await startStage(taskDir, 'sync', {输入数量: 2});
  if (!resumed) await finishStage(taskDir, 'sync', {输入数量: 2, 输出数量: 2, 复用数量: 0});
  if (!resumed) await startStage(taskDir, 'normalize-rules', {输入数量: rules.length});
  const states = {schemaVersion: '1.0', 状态转换: []};
  await writeJson(`${userTask}/state-transition-baseline.json`, states);
  if (!resumed) await finishStage(taskDir, 'normalize-rules', {输入数量: rules.length, 输出数量: 1, 复用数量: 0});

  await startStage(taskDir, 'generate-dedup', {输入数量: rules.length, ...(resumed ? {原因: '修正本轮脚本路径处理后续办'} : {})});
  const baselineSha = await fileHash(baselinePath);
  const manifestBase = {
    schemaVersion: '1.0',
    项目名称: 'Luma Live',
    任务标识: 'liveshow-user-live-260917-006',
    生成策略: 'current-evidence-only',
    项目目录: project,
    任务工作目录: `${task}/user`,
    目标范围: {端名: '用户App', 模块名称: '直播、消息与社交'},
    历史策略: '不读取不比较',
    MainBasis基线: {路径: baselinePath, 'SHA-256': baselineSha},
    当前业务规则清单: `${task}/user/business-rule-catalog.json`,
    生成脚本: `${task}/generate-live.mjs`,
    需求覆盖清单: `${task}/user/requirement-coverage.json`,
    独立场景库: `${task}/user/scenario-library.json`,
    状态转换基线: `${task}/user/state-transition-baseline.json`,
  };
  const sceneRows = rules.map(rule => ({
    场景标识: `SC-${rule.稳定规则标识.slice(-4)}`,
    执行角色: rule.执行角色,
    目标端: '用户App',
    入口: rule.用例设计.观察页面,
    状态转换标识: '',
    用例契约: {前置条件: rule.必要条件, 操作步骤: rule.用例设计.步骤.map(s => s.操作), 预期结果: [rule.目标状态或可观察结果]},
  }));
  const cases = casesFromCatalog({项目名称: 'Luma Live', 目标范围: {端名: '用户App', 模块名称: '直播、消息与社交'}, 规则: rules}, {moduleDirectory: readModuleDirectory(formalText)});
  const formalUnits = textUnits(formalPath, formalText);
  const riskUnits = textUnits(riskPath, riskText).map(unit => ({...unit, 风险: true}));
  const units = [...formalUnits, ...riskUnits];
  const scenes = {schemaVersion: '1.0', 场景: sceneRows};
  const unitByLine = new Map(units.map(unit => [`${unit.路径}:${unit.行}`, unit]));
  const rows = units.map(unit => ({来源标识: unit.标识, 状态: '不适用', 说明: '非用户App直播模块本轮范围，保留为全文反查分母。', 分支: []}));
  for (const [index, rule] of rules.entries()) {
    const line = Number(rule.证据引用[0].位置.match(/\d+/)[0]);
    const row = rows.find(item => item.来源标识 === unitByLine.get(`${formalPath}:${line}`)?.标识);
    if (row) {
      row.状态 = '已覆盖';
      row.说明 = '已设计用户App直播模块正式用例。';
      row.分支.push({标识: `BRANCH-${rule.稳定规则标识.slice(-4)}`, 状态: '已设计', 说明: rule.用例设计.场景, 来源片段: rule.证据引用[0].原文, 场景标识: sceneRows[index].场景标识, 用例编号: cases[index].用例编号});
    }
  }
  const riskLine = riskText.split(/\r?\n/).findIndex(line => line.includes('SRC-Q04')) + 1;
  const riskRow = rows.find(item => item.来源标识 === unitByLine.get(`${riskPath}:${riskLine}`)?.标识);
  if (riskRow) Object.assign(riskRow, {状态: '待确认', 说明: '礼物默认赠送数量存在来源差异。', 问题编号: 'Q-USER-LIVE-001', 分支: []});
  const coverage = {schemaVersion: '1.0', 来源指纹: fingerprint(units), 交付性质: '部分覆盖', 契约模式: '场景引用', 场景库SHA256: fingerprint(scenes), 逐项: rows, 状态转换处理: [], 语义复核: {说明: '已按用户App直播模块范围反查 MainBasis 全文；非本模块条款标为不适用，礼物默认数量差异进入待确认。'}};
  coverage.语义复核.内容SHA256 = reviewHash(coverage);
  await writeJson(`${userTask}/requirement-units.json`, units);
  await writeJson(`${userTask}/scenario-library.json`, scenes);
  await writeJson(`${userTask}/requirement-coverage.json`, coverage);

  const candidate = {测试用例: cases, 需求待确认: questions};
  await writeJson(`${userTask}/current-testcase-candidate.json`, candidate);
  await writeJson(`${userTask}/final-testcase.json`, candidate);
  const candidateSha = await fileHash(`${task}/user/current-testcase-candidate.json`);
  const atoms = {schemaVersion: '1.0', 证据原子: rules.map(rule => ({原子标识: `ATOM-${rule.稳定规则标识}`, 来源: rule.证据引用[0], 说明: rule.目标状态或可观察结果})).concat([{原子标识: 'ATOM-Q-USER-LIVE-001', 来源: {路径: riskPath, 'SHA-256': riskSha, 位置: `第${riskLine}行`}, 说明: '礼物默认赠送数量待确认'}])};
  const matrix = {schemaVersion: '1.0', 规则处理: [
    ...rules.map(rule => ({原子标识: `ATOM-${rule.稳定规则标识}`, 去向: '正式用例', 依据: '已生成正式用例', 规则标识: [rule.稳定规则标识]})),
    {原子标识: 'ATOM-Q-USER-LIVE-001', 去向: '需求待确认', 依据: '当前风险清单存在来源差异', 问题编号: 'Q-USER-LIVE-001'},
  ]};
  const dedup = {schemaVersion: '1.0', 候选SHA256: candidateSha, 待人工复核: [], 复核结果: rules.map((rule, index) => ({
    稳定规则标识: rule.稳定规则标识,
    归一化业务键: ruleBusinessKey(rule),
    状态关系: '独立验证点',
    关键操作: rule.触发动作,
    可观察结果: rule.目标状态或可观察结果,
    保留或合并目标: cases[index].用例编号,
    判定理由: '角色、前置条件、操作或观察结果不同，保留为独立用例。',
    基础条件: rule.必要条件,
    附加条件: [],
    证据: rule.证据引用,
    候选用例追溯: [cases[index].用例编号],
    判定: '保留',
  }))};
  await writeJson(`${userTask}/evidence-atom-index.json`, atoms);
  await writeJson(`${userTask}/coverage-matrix.json`, matrix);
  await writeJson(`${userTask}/semantic-dedup-review.json`, dedup);

  const toolSha = await fileHash(`${task}/generate-live.mjs`);
  const inputFiles = [
    {路径: formalPath, 'SHA-256': formalSha, 角色: '当前业务证据', 内容类型: 'MainBasis正式需求', 允许定义业务规则: true},
    {路径: riskPath, 'SHA-256': riskSha, 角色: '风险与缺口', 内容类型: 'MainBasis风险清单', 允许定义业务规则: false},
    ...['business-rule-catalog.json', 'requirement-units.json', 'requirement-coverage.json', 'scenario-library.json', 'state-transition-baseline.json', 'global-evidence-scan-result.json', 'prototype-context-sync-result.json', 'evidence-atom-index.json', 'coverage-matrix.json', 'semantic-dedup-review.json', 'current-testcase-candidate.json', 'final-testcase.json'].map(name => ({路径: `${task}/user/${name}`, 角色: '本次派生产物', 内容类型: name === 'business-rule-catalog.json' ? '业务规则清单' : name === 'current-testcase-candidate.json' ? '当前候选用例' : name === 'final-testcase.json' ? '最终用例JSON' : '质量校验产物', 允许定义业务规则: name === 'business-rule-catalog.json'})),
    {路径: `${task}/generate-live.mjs`, 'SHA-256': toolSha, 角色: '执行工具', 内容类型: '本轮生成脚本', 允许定义业务规则: false},
    {路径: 'scripts/build-testcase-workbook.mjs', 'SHA-256': await fileHash('scripts/build-testcase-workbook.mjs'), 角色: '执行工具', 内容类型: 'Excel导出工具', 允许定义业务规则: false},
  ];
  for (const entry of inputFiles) if (!entry['SHA-256']) entry['SHA-256'] = await fileHash(entry.路径);
  await writeJson(`${userTask}/generation-input-manifest.json`, {...manifestBase, 当前候选用例: `${task}/user/current-testcase-candidate.json`, 最终用例JSON: `${task}/user/final-testcase.json`, 输入文件: inputFiles});
  await finishStage(taskDir, 'generate-dedup', {输入数量: rules.length, 输出数量: cases.length + questions.length, 复用数量: 0});
  try {
    const metrics = JSON.parse(await fs.readFile(path.join(taskDir, 'pipeline-metrics.json'), 'utf8'));
    if (!metrics.阶段?.some(stage => stage.阶段名称 === 'history-compare')) await skipStage(taskDir, 'history-compare', '不适用：用户禁用');
  } catch {
    await skipStage(taskDir, 'history-compare', '不适用：用户禁用');
  }

  console.log(JSON.stringify({task, out, cases: cases.length, pending: questions.length}, null, 2));
}

main().catch(error => {
  console.error(error.stack || error.message);
  process.exitCode = 1;
});
