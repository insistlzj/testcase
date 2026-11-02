import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {currentDesign} from './reviewed-current-design.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {selectPreparation,recordPreparationReview} from '../../scripts/execution-preparation.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const b='work/liveshow-regenerate-261015-001',d=b+'/user',script=b+'/author-invitation-share-basics.mjs',folder=d+'/test-data/invitation-share-basics',page='views/invite-friends/share-options.html';
const extraction=JSON.parse(await fs.readFile(d+'/source-rule-extraction.json')),rows=[],open=['进入我的页面','点击邀请好友','点击页面的邀请好友按钮'];
const add=(rule,description,point,pre,steps,result)=>rows.push({rule,description,point,pre,steps,result});
const native='本条使用支持正常系统分享及相册保存的正式移动端测试包和真实系统界面，设备及包版本已记录；不能用静态原型弹窗、浏览器分享示例或Mock保存结果代替';
const photo='系统允许当前App正常保存图片到相册且存储空间充足；已记录保存前相册状态，本条期间设备没有其他拍照、下载或保存图片行为';
add('BR-6B634738DCE1F5','验证邀请操作提供三种明确分享方式','邀请分享的可操作集合',[],[...open,'查看分享方式集合'],'分享方式集合恰为[复制链接 / 发送给好友 / 保存图片]');
add('BR-648ED574556349','验证正常复制邀请链接后给出成功反馈','复制操作的成功提示',['设备正常剪贴板能力可用'],[...open,'点击复制链接','查看复制反馈'],'提示“复制成功”');
add('BR-B89AA194748E8F','验证选择发送给好友调起手机系统分享','分享方式与系统面板入口',[native],[...open,'点击发送给好友','查看当前系统分享界面'],'手机系统分享面板已打开');
add('BR-7E55FAABCCD923','验证邀请海报正常保存后给出相册提示','图片保存的成功提示',[native,photo],[...open,'点击保存图片','查看保存结果反馈'],'提示“图片已保存到相册”');
add('BR-7E55FAABCCD923','验证保存邀请图片在手机相册产生实际图片','邀请海报的实际保存位置',[native,photo],[...open,'点击保存图片','通过正常系统相册打开本次新增图片','查看本次新增图片的内容'],'相册存在本次正常保存的邀请海报图片');
for(const kind of ['取消','遮罩'])add('BR-17BDD245D2D650',`验证点击${kind}退出邀请分享选项`,'分享选择的退出入口',[],[...open,kind==='取消'?'点击分享选项的取消':'点击分享选项弹层外的遮罩','查看分享选项弹层是否仍打开'],'分享选项弹层已关闭');
for(const kind of ['复制链接','发送给好友','保存图片']){
 const after=kind==='发送给好友'?['关闭手机系统分享面板并返回当前App']:[];
 add('BR-1F424177049349',`验证${kind==='发送给好友'?'打开系统分享面板':kind}本身不增加成功邀请人数`,'分享动作与成功邀请的计数隔离',[native,...(kind==='保存图片'?[photo]:[]),'U1为本组正常新注册账号，从未成功邀请新用户；开始前独立确认邀请记录为空且已邀请人数0，本条期间没有任何其他账号通过其链接完成首次安装注册，也无其他邀请并发'],[...open,`点击${kind}`,...after,'若分享选项仍显示则点击取消；若已关闭则继续下一步','点击邀请页的奖励','查看当前账号已邀请好友人数'],'当前账号已邀请好友人数仍为0');
}
assert.equal(rows.length,10);
const check=await runGeneratorPreflight(process.cwd()),fixture=folder+'/dataset-template.json',readme=folder+'/README.md',data={性质:'本轮邀请分享测试数据设计，全部未执行',场景:rows.map((r,i)=>({数据标识:`INVITE-SHARE-${String(i+1).padStart(2,'0')}`,场景:r.description,准备:r.pre,独立预期:r.result,实际账号及包版本:null,实际设备及系统:null,分享前记录:[],实际系统面板或相册记录:[],实际结果:null,测试结果:'未测'}))};
await fs.mkdir(folder,{recursive:true});const instructions='# 邀请分享正常准备\n\n十组独立，普通用户U1正常登录并选择中文，从我的页面进入邀请好友，再点击页面邀请按钮。账号、设备和包版本均须填实际值；本轮没有实际登录、分享、复制或保存。全部未测。\n\n系统分享与相册组必须使用正常可用的正式移动端测试包和真实系统能力，不能以静态原型弹窗示例证明系统面板或相册保存。系统面板组只打开并观察，不需要选择接收人或发送给他人。保存组在系统允许正常保存且空间充足时操作，独立记录前后相册及本次保存时段，期间无其他新增图片行为；提示与实际图片分开检查。此处不增加未经需求定义的权限拒绝文案或格式限制。\n\n计数组使用正常新注册且从未邀请成功的账号，独立记录空邀请记录及人数0；观察期间不允许其他账号完成该链接的首次安装注册。复制和保存本身不构成注册，打开系统面板后正常关闭，不实际向其他人发消息。分享选项是否自动关闭没有被预设，仍显示时使用已有取消入口返回，再查看人数。\n\n复制成功反馈不证明链接归属正确；系统面板打开不证明分享标题、文案和链接载荷正确；相册存在海报不证明二维码归属或安装归因正确。链接独立预期、载荷观察位置、二维码识别及首次安装归因仍留在原有覆盖记录继续设计，不用原型视觉示例强行填满。实际值和结果均留空，执行时填写副本。\n';
for(const[p,v]of[[fixture,JSON.stringify(data,null,2)+'\n'],[readme,instructions]]){try{assert.equal(await fs.readFile(p,'utf8'),v,'不覆盖不同准备或执行记录');}catch(e){if(e.code!=='ENOENT')throw e;await fs.writeFile(p,v);}}
const review='按当前分享选项原文只生成有直接入口和观察位置的点：三种操作、复制反馈、系统分享面板、保存反馈、真实相册图片、两种关闭入口、三种动作不产生成功邀请。系统分享仅调起不实际发送，使用正式移动测试包与系统能力准备要求，不把原型额外海报示例当真实保存。邀请计数用从未邀请成功的正常新账号和无并发注册隔离，不编造链接格式、分享文案、权限拒绝规则或二维码归属。上述限制不等于整项分享业务已完成。';
console.log(await publishSourceContracts(d,(r,p,x,index)=>rows.filter(q=>q.rule===r.规则标识).map(q=>{const item=currentDesign(r,index.页面[page],{description:q.description,point:q.point,pre:['普通用户U1已正常登录当前账号并选择中文，可从我的页面正常进入邀请好友',...q.pre],steps:q.steps,result:q.result,data:[`独立正常准备见${readme}，本条数据和空执行记录见${fixture}中的“${q.description}”`],role:'用户',priority:'P2',priorityReason:'分享入口及成功邀请计数应与实际操作和注册条件一致',type:'功能需求',proof:extraction.规则.filter(z=>z.页面.includes('views/invite-friends/share-options.html')&&[q.rule,'BR-1F424177049349'].includes(z.规则标识)).flatMap(z=>z.来源),review});item.页面=[page];item.准备引用=[{路径:fixture,SHA256:fingerprint(Buffer.from(JSON.stringify(data,null,2)+'\n')),位置:q.description,用途:'本条独立准备数据与空执行记录，禁止定义业务规则'}];selectPreparation(item,item.执行准备设计.条件用途,{删去条件的影响:review,优先级判断:item.优先级依据});recordPreparationReview(item,review);return item;}),script));console.log(await refineContracts('user',()=>undefined));
const mp=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const p of[fixture,readme])if(!m.输入文件.some(e=>e.路径===p))m.输入文件.push({路径:p,角色:'本次派生产物',内容类型:'本轮邀请分享与真实系统能力正常准备数据，未执行业务',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');await assertGeneratorPreflightCurrent(process.cwd(),check);
