import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
import {splitAtomicResults} from '../../scripts/validate-testcase-json.mjs';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const load=async p=>JSON.parse(await fs.readFile(p,'utf8')),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const states=await load(`${family}/reviewed-state-transitions.json`);
const transition=(object,from,action,role,end,to,observed)=>({共同业务对象:object,来源状态:from,触发动作:action,执行角色:role,操作端:end,目标状态:to,观察端:observed});
const joinGuildPass=transition('入会申请单','待公会审核','公会初审通过','公会长','公会App','待平台审核',['用户App','公会App','管理后台']);
const platformPass=transition('入会申请单','待平台审核','平台终审通过','平台管理员','管理后台','平台通过',['用户App','公会App','管理后台']);
const platformReject=transition('入会申请单','待平台审核','平台终审驳回','平台管理员','管理后台','平台驳回',['用户App','公会App','管理后台']);
function author(rule,page){
 const t=rule.条款,f=rule.字段,role=rule.角色,items=[],base=[`执行角色为${role}，当前账号具备${page.name}访问资格`];
 const add=(point,pre,steps,expected,state)=>{assert.equal(splitAtomicResults(expected).length,1,expected);items.push({执行角色:role,目标端:page.endName,入口:page.file,用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[expected]},验证子项:point,场景:`验证${page.name}中${point}对应的单一结果`,用例类型:'业务流程',...(state?{状态转换:state}:{})});};
 const view=object=>[`进入${page.name}页面`,`查看申请J1的${object}`];
 if(page.file.includes('/user/')&&t==='提交后进入公会审核')add('入会提交转公会初审',['用户U1无公会关系且没有处理中申请；所选公会G1为启用状态；申请表实名、+62电话、本人照片、KTP正反面资料均完整'],[`进入${page.name}页面`,'点击提交按钮','查看本次申请J1的审核节点'],'申请J1进入待公会审核',transition('入会申请单','未提交','用户提交入会申请',role,page.endName,'待公会审核',['用户App','公会App','管理后台']));
 if(page.file.includes('/user/')&&t==='重新申请生成新单，重新由公会审核，公会通过后才进入平台审核')add('驳回后新单重新初审',['用户U1旧申请J0已被平台驳回；当前没有在会关系或处理中申请；新的启用公会G2及完整申请资料已准备'],[`进入${page.name}页面`,'填写新的申请资料','点击提交按钮','查看新申请J1的公会审核节点'],'新申请J1状态为待公会审核',transition('入会申请单','平台驳回','用户重新提交入会申请',role,page.endName,'待公会审核',['用户App','公会App','管理后台']));
 if(t==='旧单的审核结果保留为历史，不继承到新单')add('新单不继承旧通过节点',['用户U1旧申请J0公会已通过、平台已驳回；新申请J1已提交且待公会审核'],view('公会审核结果'),'新申请J1公会审核结果为待审核');
 if(t==='任一必填项未完成 -> 提交按钮不可用'){
   for(const field of ['姓名','电话','本人照片','证件正面照片','证件反面照片'])add(`缺少${field}禁止提交`,[`当前表单仅${field}未填写或未上传，其他必填内容完整`],[`进入${page.name}页面`,`查看提交按钮的可操作状态`],'提交按钮不可用');
 }
 if(t==='切换证件类型 -> 清空已上传的证件正面和反面照片，需要重新上传')for(const field of ['证件正面照片','证件反面照片'])add(`切换类型清空${field}`,['当前证件类型为KTP，已上传对应正面图片A和反面图片B'],[`进入${page.name}页面`,'选择SIM证件类型',`查看${field}上传区域`],`${field}上传内容已清空`);
 if(f==='姓名'&&t==='必填，去除首尾空格后不能为空')for(const value of ['', '   '])add(value?'全空格姓名不可提交':'空姓名不可提交',['当前表单其他必填项全部有效'],[`进入${page.name}页面`,value?'输入姓名为三个空格':'清空姓名输入框','查看提交按钮可操作状态'],'提交按钮不可用');
 if(f==='证件类型'&&/默认选择 KTP/u.test(t))add('认证证件默认KTP',['本次新建申请，未修改证件类型'],[`进入${page.name}页面`,'查看证件类型单选值'],'证件类型默认选中KTP');
 if(t==='公会审核通过后，自动进入平台审核节点，无需用户再次提交')add('用户侧公会通过转平台审核',['申请J1提交后已由公会初审通过，平台尚未处理；用户未执行第二次提交'],view('平台审核节点'),'申请J1平台审核节点为审核中',joinGuildPass);
 if(t==='公会显示“已通过”，平台显示“审核中”，不能重复提交或开播'){
  add('公会通过节点显示',['申请J1公会初审已通过且平台终审待审核'],view('公会审核节点'),'公会审核节点显示“已通过”',joinGuildPass);
  add('平台审核节点显示',['申请J1公会初审已通过且平台终审待审核'],view('平台审核节点'),'平台审核节点显示“审核中”',joinGuildPass);
 }
 if(t==='平台审核通过后即成为主播，时间线最终节点显示已完成，不展示操作按钮'){
   add('用户侧终审通过最终节点',['申请J1已被平台终审通过；当前用户U1为申请人'],view('成为主播节点'),'成为主播节点显示已完成',platformPass);
   add('用户侧完成节点无操作',['申请J1已被平台终审通过；当前用户U1为申请人'],view('成为主播节点操作区域'),'成为主播节点不展示操作按钮',platformPass);
 }
 if(t==='通过后加入申请公会并获得主播身份'){
   const pre=['申请J1待平台终审；已由目标公会G1初审通过；G1当前启用；申请人U1尚无公会关系'],steps=[`进入${page.name}页面`,'选择审核结果为通过','确认本次审核设置','点击确认按钮','查看申请人U1的身份'];
   add('终审通过获得主播身份',pre,steps,'申请人U1获得主播身份',platformPass);
   add('终审通过加入申请公会',pre,[...steps.slice(0,-1),'查看申请人U1的所属公会'],'申请人U1加入申请公会G1',platformPass);
 }
 if(t==='仅待审核且公会仍启用可处理')add('终审仅待审核可处理',['申请J1待平台终审且公会G1启用；其余申请J0已处理'],[`进入${page.name}页面`,'查看申请J1审核操作区域'],'申请J1允许选择通过或驳回');
 if(t==='已失效不可通过或驳回')add('已失效终审禁止再处理',['申请J1因申请公会停用已失效；公会随后重新启用'],view('审核操作区域'),'申请J1不能再通过或驳回');
 if(t==='公会审核中：直播权限仍未申请')add('公会初审期间直播资格未获得',['申请J1待公会审核，申请人尚未获得主播身份'],view('直播权限状态'),'直播权限仍未申请');
 if(t==='公会或平台驳回后，本次申请单结束'&&page.endName==='公会App'){
  const pre=['申请J1待公会初审，目标公会启用，用户尚未入会'],steps=[`进入${page.name}页面`,'选择申请J1驳回操作','输入驳回理由“资料不完整”','点击确认驳回按钮','查看申请J1状态'];
  add('公会驳回申请终态',pre,steps,'申请J1状态为公会驳回',transition('入会申请单','待公会审核','公会初审驳回',role,page.endName,'公会驳回',['用户App','公会App','管理后台']));
 }
 if(t==='驳回原因'&&f==='驳回原因')return items;
 if(page.页面==='noop')return items;
 if(t==='退会原因为空 -> 提交按钮不可用')add('空退会原因禁止提交',['主播H1当前在公会G1，且没有处理中退会申请'],[`进入${page.name}页面`,'清空退会原因输入框','查看提交按钮可操作状态'],'提交按钮不可用');
 if(t==='填写有效原因后按钮可用')add('有效退会原因允许提交',['主播H1当前在公会G1，且没有处理中退会申请'],[`进入${page.name}页面`,'输入退会原因为“个人安排调整”','查看提交按钮可操作状态'],'提交按钮可用');
 if(t==='提交成功 -> 生成处理中申请'&&rule.页面[0]==='guild-leave-application.html')add('退会提交待公会审核',['主播H1当前在公会G1；没有处理中退会申请'],[`进入${page.name}页面`,'输入退会原因为“个人安排调整”','点击提交按钮','查看退会申请状态'],'新退会申请状态为处理中',transition('退会申请单','未提交','主播提交退会申请',role,page.endName,'待公会审核',['用户App','公会App']));
 if(t==='待审核时公会先移除该主播 -> 退会申请已失效，不再允许审核')add('移除主播使退会申请失效',['主播H1原在公会G1，退会申请L1待审核；公会已直接移除H1'],[`进入${page.name}页面`,'查看退会申请L1状态'],'退会申请L1状态为已失效');
 if(t==='旧单审核结果只读保留，不继承到新单')add('旧入会结果只读保留',['旧申请J0被驳回，新申请J1已重新提交；当前查看J0'],[`进入${page.name}页面`,'查看旧申请J0审核结果的可编辑状态'],'旧申请J0审核结果只读');
 if(t==='关系为已退出')add('移除主播后公会关系',['主播H1退会申请L1待审核期间被公会直接移除'],[`进入${page.name}页面`,'查看主播H1公会关系'],'主播H1公会关系为已退出');
 return items;
}
for(const slug of ['user','guild','admin']){
 const task=`${family}/${slug}`,[extraction,index,contracts,coverage,units]=await Promise.all(['source-rule-extraction.json','mainbasis-page-index.json','independent-source-contracts.json','requirement-coverage.json','requirement-units.json'].map(n=>load(`${task}/${n}`))),touched=new Set();let added=0;
 for(const rule of extraction.规则){if(rule.页面[0].startsWith('views/'))continue;const page=index.页面[rule.页面[0]];
  for(const item of author(rule,page)){
   const id=`SC-${fingerprint([rule.规则标识,'membership',item]).slice(0,14).toUpperCase()}`;if(contracts.场景契约.some(p=>p.场景标识===id))continue;
   contracts.场景契约.push({场景标识:id,规则标识:[rule.规则标识],源场景类型:'入退会逐场景语义设计',来源:rule.来源,页面:rule.页面,...item,尚缺内容:[],说明:'依据当前来源拆分操作角色、申请节点、单一身份或关系结果；跨端观察以既有状态为前提，不伪装成当前端执行他端动作'});added++;
   for(const e of rule.来源){const u=units.find(u=>!u.风险&&u.行===Number(e.位置.split(':').at(-1))),r=coverage.逐项.find(r=>r.来源标识===u.标识),fragment=u.原文.includes(rule.条款)?rule.条款:e.原文,bid=`RB-${fingerprint([u.标识,rule.规则标识,id]).slice(0,16).toUpperCase()}`;
    r.分支基线??=[];r.结果基线??=[];r.分支基线.push({标识:bid,来源片段:fragment,执行角色:item.执行角色,目标端:item.目标端,入口:item.入口,用例契约:item.用例契约,尚缺内容:[],源场景标识:id,源规则标识:rule.规则标识});r.结果基线.push({标识:`RR-${fingerprint([u.标识,id]).slice(0,16).toUpperCase()}`,来源片段:fragment,结果说明:item.用例契约.预期结果[0],分支标识:[bid]});r.分支.push({标识:bid,来源片段:fragment,状态:'未覆盖',说明:'从当前需求补齐入退会契约，尚须渲染校验'});touched.add(u.标识);
   }
   if(item.状态转换){const st={...item.状态转换,状态转换标识:`ST-${fingerprint(item.状态转换).slice(0,16).toUpperCase()}`,证据:rule.来源,关联场景:[id]};const old=states.状态转换.find(s=>s.状态转换标识===st.状态转换标识);if(old){old.关联场景=[...new Set([...old.关联场景,id])];old.证据.push(...rule.来源);}else states.状态转换.push(st);}
  }
 }
 for(const r of coverage.逐项.filter(r=>touched.has(r.来源标识))){for(const b of r.分支){b.状态='未覆盖';delete b.用例编号;b.说明='返回受影响来源重新锁定及渲染，保留全部旧分支契约';}r.状态='未覆盖';r.分支基线复核={说明:'当前原文补充入退会节点、提交校验和跨端观察；未完成内容保留，不读取历史或候选预期反推基线',内容SHA256:requirementBranchHash(units.find(u=>u.标识===r.来源标识),r)};}
 sealCoverageBranches(units,coverage);await save(`${task}/independent-source-contracts.json`,contracts);await save(`${task}/requirement-coverage.json`,coverage);
 const manifest=await load(`${task}/generation-input-manifest.json`),script=`${family}/complete-membership-contracts.mjs`;if(!manifest.输入文件.some(e=>e.路径===script))manifest.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮入退会语义设计工具',允许定义业务规则:false});for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,manifest);
 console.log(JSON.stringify({端:slug,新增入退会契约:added,受影响来源:touched.size}));
}
await save(`${family}/reviewed-state-transitions.json`,states);
