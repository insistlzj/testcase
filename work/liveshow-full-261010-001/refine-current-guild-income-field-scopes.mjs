import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',task=family+'/guild',script=family+'/refine-current-guild-income-field-scopes.mjs';
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');await verifyMainBasis(process.cwd(),'liveshow-proto');
const [units,cov,c,ex]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json','source-rule-extraction.json'].map(n=>read(task+'/'+n)));
const proof=currentPageEvidence(['guild-income.html','guild-income-day-detail.html','guild-host-data.html','guild-host-detail.html','guild-member-list.html','guild-home.html','guild-host-list.html']);
const pre=[
 '公会长C1(ID4001)本人登录并管理启用公会G1(ID3001)，有本会历史主播和经营数据查看权限；受控业务时钟为2026年10月14日15:00，以下日期均按平台已登记业务时区，查询与统计同步完成，没有并发数据变化',
 'H1(ID2001)在G1的有效关系为2026年9月1日至10月12日12:00；该时点退会后于10月13日加入G2(ID3002)。H2(ID2002)自9月1日起持续属于G1；H3(ID2003)始终属于G3(ID3003)',
 'G1内有效已结束场次：H1的S0(ID7000)为9月30日10:00-11:00，收益30金币；H1的S1(ID7001)为10月11日09:00-12:00，收益100金币；H1的S4(ID7004)为10月12日09:00-10:00，收益50金币',
 'G1内H2已结束S2(ID7002)为10月11日09:00-11:00，收益30金币；S3(ID7003)为10月11日13:00-14:00，收益20金币。上述收益分别来自普通礼物单价10金币成功赠送3、10、5、3、2件，真实金币付款，无门票或幸运礼物',
 '范围外对照：H1入会前8月29日在G2收益900金币；H1退会后10月13日在G2的S5(ID7005)收益200金币；H3在G3的10月11日收益400金币。G1运营O1当日另有10000虚拟金币成功送礼及一笔10真实金币失败赠送，均不形成主播收益；线下公会分成另为10USD。除此之外没有场次、收益或收支'
];
const day=['进入公会经营数据页','选择日数据','打开自定义日期范围','设置开始日期2026年10月11日和结束日期2026年10月12日','点击日期范围确定按钮'];
const month=['进入公会经营数据页','选择月数据','打开月份范围自定义','设置开始月份2026年9月和结束月份2026年10月','点击月份范围确定按钮'];
const specs=[
 [7268,'BR-5C860B2B84D349','SC-63FE92ADB54488','首页当日收益不采用十一日历史总额',['进入当前G1公会首页','查看2026年10月14日今日概况的当日收益'],'今日收益为0金币'],
 [7268,'BR-5C860B2B84D349','SC-8B1D5BAF922F44','首页当日收益不采用十一日历史总额',['进入当前G1公会首页','查看2026年10月14日今日概况的当日收益'],'今日收益为0金币'],
 [7809,'BR-CABADA839F9F5B','SC-EC53FA67F7C0F8','主播业绩两日收益保留有效历史关系',['进入当前G1主播业绩列表','打开自定义日期范围','设置开始日期2026年10月11日和结束日期2026年10月12日','点击确定按钮','查看数据中心主播收益'],'所选两日主播收益为200金币'],
 [7809,'BR-CABADA839F9F5B','SC-80F0FE95443593','主播业绩两日收益保留有效历史关系',['进入当前G1主播业绩列表','打开自定义日期范围','设置开始日期2026年10月11日和结束日期2026年10月12日','点击确定按钮','查看数据中心主播收益'],'所选两日主播收益为200金币'],
 [8857,'BR-297BAD6ED43355','SC-C9FB164EE05C03','单主播H1两日收益排除H2及其他公会',['进入本会已退会主播列表','打开H1(ID2001)详情','点击H1直播记录入口','打开自定义日期范围','设置开始日期2026年10月11日和结束日期2026年10月12日','点击确定按钮','查看所选H1的数据中心收益'],'H1所选两日收益为150金币'],
 [9111,'BR-4DAF5DA945EC5E','SC-2547D9906FCA91'],
 [9114,'BR-1F2916A86F08B9','SC-270A96D98AA5D3'],
 [9117,'BR-F585B43ABBD5C7','SC-6F831C0C422FB5','公会十一日收益只累计当日有效关系', [...day,'查看2026年10月11日数据行的收益金币'],'十一日收益为150金币'],
 [9131,'BR-C00B1C44A8668D','SC-A4B973E9E23BE8','公会十月行收益不累加九月行',[...month,'查看2026年10月数据行的收益'],'十月行收益为200金币'],
 [9145,'BR-E2A8094CB99264','SC-698968444D300F','公会两日数据中心收益排除其他日期',[...day,'查看日数据中心公会收益'],'所选两日公会收益为200金币'],
 [9151,'BR-A21EF1D426E048','SC-638E11FF4A4C7F','公会两日开播人数按有效关系主播去重',[...day,'查看日数据中心开播人数'],'所选两日开播人数为2人'],
 [9165,'BR-25C4A92EA4CD93','SC-846AA15FB14231','公会九至十月数据中心收益包含两月',[...month,'查看月数据中心公会收益'],'所选九至十月公会收益为230金币'],
 [9171,'BR-1FFEC469311705','SC-34158B475CA056','公会九至十月开播人数不累加月份人数',[...month,'查看月数据中心开播人数'],'所选九至十月开播人数为2人'],
 [9244,'BR-D0311BFCAF336B','SC-F634EB85600001','公会今日经营详情收益排除历史日期',['进入当前G1公会首页','点击今日概况入口','查看2026年10月14日当日经营详情的数据中心收益'],'当日数据中心收益为0金币']
];let repaired=0,closed=0;
for(const [line,rid,sc,point,steps,result]of specs){
 const u=units.find(u=>!u.风险&&u.行===line),row=cov.逐项.find(r=>r.来源标识===u.标识),r=ex.规则.find(r=>r.规则标识===rid),p=c.场景契约.find(p=>p.场景标识===sc);assert(r&&p);assert(r.来源.some(e=>e.位置==='MainBasis统一需求文档.md:'+line));assert(u.原文.includes(r.条款));assert(p.规则标识.includes(rid));
 if(point&&!p.原字段范围契约){
  p.原字段范围契约=structuredClone(p.用例契约);p.原字段验证子项=p.验证子项;p.验证子项=point;p.执行角色='公会长C1本人';p.用例契约={前置条件:pre,操作步骤:steps,预期结果:[result]};p.入口证据=proof;p.说明='回读当前字段范围后修正：单主播与全部主播、日行与月行、日期范围与月份范围分别计算；原错误设计及编号留存';repaired++;
 }
 if(point){
  if(p.验证子项!==point){p.入口修正前设计??=structuredClone(p.用例契约);p.验证子项=point;}
  p.用例契约={前置条件:pre,操作步骤:steps,预期结果:[result]};
  p.用例契约.操作步骤=p.用例契约.操作步骤.map(s=>s.replace(/^设置开始日期/,'选择开始日期').replace(/^设置开始月份/,'选择开始月份'));
  const data={7268:[0,0],7809:[100,50,30,20],8857:[100,50],9117:[100,30,20],9131:[100,50,30,20],9145:[100,50,30,20],9151:[1,1],9165:[30,100,50,30,20],9171:[1,1],9244:[0,0]}[line];assert(data);const hosts=[9151,9171].includes(line),total=data.reduce((a,b)=>a+b,0),unit=hosts?'人':'金币';
  p.原字段计算??=structuredClone(p.计算||null);p.用例契约.预期结果=[result.replace(/为\d+/, '计算结果='+total)];
  p.计算={公式:hosts?'满足范围及有效公会关系且至少完成一场的主播去重计数':'纳入本字段主播集合、有效关系及明确日/月范围的成功真实金币收益相加',数据范围:point,结果单位:unit,证据:[0],变量:data.map((n,i)=>({名称:'V'+i,业务含义:hosts?(i===0?'H1':'H2')+'在范围内满足至少完成一场的去重计数':{7268:['H1今日有效收益','H2今日有效收益'],7809:['S1','S4','S2','S3'],8857:['S1','S4'],9117:['S1','S2','S3'],9131:['S1','S4','S2','S3'],9145:['S1','S4','S2','S3'],9165:['S0','S1','S4','S2','S3'],9244:['H1今日有效收益','H2今日有效收益']}[line][i],单位:unit,数值:n})),表达式:{运算:'+',参数:data.map((_,i)=>({变量:'V'+i}))},最终值:total};
  for(const copy of c.场景契约.filter(x=>x.原未完成字段基线&&x.规则标识.includes(rid))){copy.原计算修正前契约??=structuredClone(copy.用例契约);copy.用例契约=structuredClone(p.用例契约);copy.计算=structuredClone(p.计算);copy.验证子项=p.验证子项;}
  for(const b of row.分支基线.filter(b=>b.原未完成字段基线&&b.源规则标识===rid)){b.用例契约=structuredClone(p.用例契约);for(const z of row.结果基线)if(z.分支标识.includes(b.标识))z.结果说明=p.用例契约.预期结果[0];}
 }
 for(const b of row.分支基线.filter(b=>b.源场景标识===sc)){b.原字段范围基线??=structuredClone(b);b.执行角色=p.执行角色;b.目标端=p.目标端;b.入口=p.入口;b.用例契约=structuredClone(p.用例契约);b.尚缺内容=[];for(const z of row.结果基线)if(z.分支标识.includes(b.标识)){z.原字段结果说明??=z.结果说明;z.结果说明=p.用例契约.预期结果[0];}}
 const originals=row.分支基线.filter(b=>b.源规则标识===rid&&b.尚缺内容.length);assert(originals.length<=1,'同字段复合缺口需另行逐项核对');
 for(const b of originals){
  const original=structuredClone(b),old=c.场景契约.find(p=>p.场景标识===b.源场景标识);assert(!old||old.尚缺内容.length);const replacement={...structuredClone(p),场景标识:b.源场景标识,原未完成字段基线:original,源场景类型:'当前独立字段义务复核'};if(old)Object.assign(old,replacement);else c.场景契约.push(replacement);
  b.原未完成字段基线??=original;b.执行角色=p.执行角色;b.目标端=p.目标端;b.入口=p.入口;b.用例契约=structuredClone(p.用例契约);b.尚缺内容=[];for(const z of row.结果基线)if(z.分支标识.includes(b.标识)){z.原字段结果说明??=z.结果说明;z.结果说明=p.用例契约.预期结果[0];}closed++;
 }
 row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'按本字段明确的主播集合、有效关系和日/月范围独立复算；已具体设计的日场次与达标样本保留，泛指周期或错误页面的收益设计已局部修正。未从候选反推需求，不重建无关来源',内容SHA256:requirementBranchHash(u,row)};
}
sealCoverageBranches(units,cov);await save(task+'/independent-source-contracts.json',c);await save(task+'/requirement-coverage.json',cov);
for(const end of ['user','guild','admin']){const path=family+'/'+end+'/generation-input-manifest.json',m=await read(path);if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'公会收益与人数统计逐字段范围局部修正',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(path,m);}
console.log(JSON.stringify({修正字段场景:repaired,补齐原发现:closed}));
