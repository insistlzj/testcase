import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {selectPreparation,recordPreparationReview} from '../../scripts/execution-preparation.mjs';
import {currentDesign} from './reviewed-current-design.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const base='work/liveshow-regenerate-261015-001',d=base+'/user',folder=d+'/test-data/live-visits',script=base+'/author-home-card-and-visits.mjs',check=await runGeneratorPreflight(process.cwd());
const files=['README.md','execution-record-template.json'],refs=await Promise.all(files.map(async f=>({路径:folder+'/'+f,SHA256:fingerprint(await fs.readFile(folder+'/'+f)),位置:'完整文件',用途:'本轮正常开播及实际进入事件准备方法或待填模板，不定义业务规则，不证明已准备完成'})));
const mp=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const r of refs)if(!m.输入文件.some(e=>e.路径===r.路径))m.输入文件.push({路径:r.路径,角色:'本次派生产物',内容类型:'本轮首页场次访问测试的正常准备说明及待填记录',允许定义业务规则:false,'SHA-256':r.SHA256});await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');
const observer='普通观察用户U0已登录，已记录本人及主播H1实际ID、H1昵称及本场主题，可据昵称和主题识别首页当前列表中的目标场次S1；U0只在首页观察，不进入目标场次';
const rows=[];
for(const [label,prep,result]of [
 ['封面','准备人员在正常开播时选择合法封面图片并独立记录该实际文件，S1持续直播且未修改封面','卡片封面为开播时已独立记录的本场封面'],
 ['主题','准备人员在正常开播时填写主题并独立记录实际文本，S1持续直播且未修改主题','卡片主题与已记录的本场实际主题一致'],
 ['主播','已从主播本人账号资料独立记录H1当前昵称，S1持续直播且昵称未改变','卡片主播昵称为已记录的H1当前昵称'],
 ['分类','准备人员在正常开播时选择当前合法直播分类并独立记录实际分类，S1持续直播且未切换分类','卡片分类与已记录的本场实际分类一致']
])rows.push({rule:'BR-67A2101E832FB7',description:`验证首页直播卡片的${label}对应当前场次`,point:`场次卡片${label}归属`,pre:[observer,prep],steps:['进入首页直播列表',`查看已记录目标场次S1卡片的${label}`],result});
const isolated='准备人员已按说明正常新建独立直播场次S1，记录实际场次ID和开播时间；S1持续直播且仅有本条列明事件，无其他访客、自动进入或并发进入，事件均来自独立操作记录';
for(const [rule,label,prep,count]of [
 ['BR-48008DA12ED2FF','新场次初始','新建普通直播S1后尚无任何观众成功进入',0],
 ['BR-C53045FF42A109','普通用户单次进入','非运营账号U1满足准入条件，正常成功进入S1一次',1],
 ['BR-053C10EDE30637','同一用户重复进入','同一非运营账号U1满足准入条件，正常进入、退出并再进入，共完成3次成功进入',3],
 ['BR-C53045FF42A109','不同账号访问事件累计','非运营账号U1正常成功进入2次，U2正常成功进入1次，两账号实际ID及事件均已独立记录',3],
 ['BR-053C10EDE30637','仅列表曝光','新建普通直播S1后尚无任何观众成功进入',0],
 ['BR-053C10EDE30637','密码校验失败','S1为允许广场展示且关闭粉丝团限制的密码房；非运营U1满足其他准入条件，输入与实际密码不同的错误密码并校验失败，未成功进入S1；已独立记录失败操作',0],
 ['BR-053C10EDE30637','门票余额不足失败','S1为实际正金币票价P的门票房；非运营U1未持有本场门票且真实金币余额小于P，正常尝试购票因余额不足失败，未成功进入S1；已独立记录失败操作',0]
])rows.push({rule,description:`验证${label}时首页场次访问次数`,point:'本场成功进入事件计数',pre:[observer,isolated,prep],steps:['进入首页直播列表',...(label==='仅列表曝光'?Array.from({length:3},()=>['刷新首页直播列表']).flat():[]),'查看已记录目标场次S1卡片的访问次数'],result:`该场次卡片访问次数为${count}`,proof:['BR-C53045FF42A109','BR-053C10EDE30637','BR-48008DA12ED2FF']});
for(const [rule,label,result]of [
 ['BR-59999F7FEA1DC0','标题','通知说明标题为“开启通知”'],
 ['BR-832323DEF0851F','正文','通知说明正文为“开启后，你可以及时收到关注主播开播、互动消息及平台公告。”'],
 ['BR-B8940EDF15015B','操作选项','通知说明的操作选项集合为[暂不开启 / 开启通知]']
])rows.push({rule,description:`验证首次首页通知说明的${label}内容`,point:`通知说明${label}`,pre:['普通用户已正常登录，首页正显示该账号尚未作选择的首次通知说明'],steps:[`查看首次通知说明的${label}`],result,proof:['BR-EEADD4F242D979'],priority:'P2'});
assert.equal(rows.length,14);
console.log(await publishSourceContracts(d,(r,page,x,index)=>rows.filter(row=>row.rule===r.规则标识).map(row=>{
 const review='当前MainBasis直接定义本场卡片字段及访问事件计数。观察者只留首页，实际进入或失败操作由准备人员先在指定账号正常完成，事件次数来自独立记录；同用户3次与两用户共3次用于区分访问事件和去重人数，列表曝光、密码失败、购票余额不足均不充当成功进入。各场次隔离，未声明直播结束后固化已覆盖，也不模拟运营账号登录或系统故障。通知只核对当前正式文案及选项，通过新账号正常登录触发，不控制系统权限。准备说明与空模板不是实际运行证据。';
 const p=currentDesign(r,index.页面['live-plaza.html'],{description:row.description,point:row.point,pre:row.pre,steps:row.steps,result:row.result,proof:x.规则.filter(q=>(row.proof||[]).includes(q.规则标识)).flatMap(q=>q.来源),priority:row.priority||'P1',priorityReason:row.priority==='P2'?'确保首次通知告知内容及可选操作符合已确认文本':'区分场次身份、访问事件及失败行为，防止错误展示和虚增访问次数',type:'功能需求',review});
 p.准备引用=refs;selectPreparation(p,p.执行准备设计.条件用途,{删去条件的影响:review,优先级判断:p.优先级依据});recordPreparationReview(p,review);return p;
}),script));console.log(await refineContracts('user',()=>undefined));await assertGeneratorPreflightCurrent(process.cwd(),check);
