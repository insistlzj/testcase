import fs from 'node:fs/promises';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',changes=[];
for(const slug of ['user','guild','admin']){
 const task=`${family}/${slug}`,load=async n=>JSON.parse(await fs.readFile(`${task}/${n}`,'utf8'));
 const contracts=await load('independent-source-contracts.json'),units=await load('requirement-units.json'),coverage=await load('requirement-coverage.json');
 const changed=new Set();
 for(const p of contracts.场景契约.filter(p=>!p.尚缺内容.length)){
  const c=p.用例契约,result=c.预期结果[0],before=fingerprint(p);let reason='';
  if(p.源场景类型==='状态转换'&&/^同步更新/u.test(result)){
   c.前置条件.push('当前选择当日；同一统计对象A、B、C当日值分别300、200、100金币，本周值分别350、800、900金币；无其他对象进入前三');
   c.操作步骤=[c.操作步骤[0],'选择本周周期','查看榜单更新后的内容'];
   if(result==='同步更新前三名'){p.验证子项='本周前三名排列';c.预期结果=['前三名展示对象C、B、A'];}
   else if(result==='同步更新列表排名'||result==='同步更新完整榜单'){p.验证子项='本周列表排名';c.预期结果=['列表排名依次为C第1、B第2、A第3'];}
   else if(result==='同步更新我的排名'){c.前置条件.push('当前登录账号为统计对象A');p.验证子项='本周本人排名';c.预期结果=['我的排名为第3名'];}
   else {p.验证子项=result.includes('收礼')?'本周收礼统计':'本周贡献统计';c.预期结果=[`对象A的${result.includes('收礼')?'收礼值':'贡献值'}为350金币`];}
   reason='补齐周期、不同周期的具体统计值和观察对象，不用通用入口子项掩盖不同结果';
  }
  if(p.页面[0]==='search-results.html'&&/有主播身份进入|非主播进入/u.test(result)){
   const host=result.startsWith('有主播身份');c.前置条件.push(`搜索结果中账号T1${host?'具备':'不具备'}主播身份，当前未开播`);
   c.操作步骤=[c.操作步骤[0],'点击搜索结果中的账号T1'];c.预期结果=[host?'进入账号T1的主播主页':'进入账号T1的用户主页'];p.验证子项=host?'未开播主播主页入口':'普通用户主页入口';reason='原结果包含身份条件，将其显式放入可准备前提';
  }
  if(p.页面[0]==='live-room.html'&&p.源场景类型==='状态转换'&&c.操作步骤.includes('进入普通房')){
   c.前置条件.push('主播H1的普通房当前正在直播；观众U1账号正常且与H1无拉黑关系、本场未被踢出');c.操作步骤=['进入首页','点击主播H1的普通房直播卡片'];p.验证子项=result.startsWith('不显示')?'普通房准入无遮罩':'普通房直播内容';reason='从真实准入入口执行，区分直播内容与遮挡弹层观察点';
  }
  if(p.页面[0]==='auth-country-select.html'&&p.源场景类型==='状态转换'){
   c.前置条件=['执行角色为未登录用户，当前处于手机号登录流程','原区号为+62，已输入手机号81234567890，当前登录方式为验证码登录，协议已勾选'];
   c.操作步骤=['打开国家或地区选择页',c.操作步骤.at(-1).includes('返回')?'点击返回按钮':'选择马来西亚+60'];
   if(result==='保留已输入手机号'){p.验证子项='手机号输入保留';c.预期结果=['手机号输入框保持81234567890'];}
   else if(result==='保留登录方式'){p.验证子项='验证码登录方式保留';c.预期结果=['登录方式保持验证码登录'];}
   else if(result==='不改变原区号'){p.验证子项='取消地区选择保留区号';c.预期结果=['区号仍为+62'];}
   else p.验证子项='地区选择返回页面';reason='补齐已输入数据和返回观察对象，不把登录前入口要求写成已登录';
  }
  if(result==='礼物数量为2+3=5件'){c.预期结果=['礼物数量计算结果为2+3=5件'];reason='保留原公式和测试数据，明确可复算的最终值';}
  if(result==='主播收益汇总为100+200=300金币'){c.预期结果=['主播收益合计结果为100+200=300金币'];reason='保留原公式和测试数据，明确合计结果';}
  if(p.页面[0]==='admin-recharge-package-edit.html'&&p.源场景类型==='状态转换'&&/单用户限购显示|有效时间显示/u.test(result)){
   p.验证子项=result.includes('限购')?'首充套餐限购次数':'首充套餐有效期';c.前置条件.push('编辑一个原类型为普通套餐的测试套餐');reason='区分限购和有效期的独立观察对象';
  }
  if(before!==fingerprint(p)){p.场景=`验证${p.验证子项}在当前准备状态下的结果`;p.说明+='；'+reason;changed.add(p.场景标识);changes.push({端:slug,场景:p.场景标识,依据:p.来源,修正:reason});}
 }
 for(const row of coverage.逐项)if(row.分支基线){let touched=false;for(const b of row.分支基线)if(changed.has(b.源场景标识)){const p=contracts.场景契约.find(p=>p.场景标识===b.源场景标识);b.用例契约=p.用例契约;const branch=row.分支.find(x=>x.标识===b.标识);branch.状态='未覆盖';branch.说明='返回当前来源修正独立契约，须重新渲染及校验';touched=true;}
  if(touched){for(const branch of row.分支){branch.状态='未覆盖';branch.说明='本来源锁定契约局部修正，重新绑定来源依赖内的设计';}row.状态='未覆盖';row.分支基线复核.内容SHA256=requirementBranchHash(units.find(u=>u.标识===row.来源标识),row);}
 }
 sealCoverageBranches(units,coverage);
 for(const [name,data] of [['independent-source-contracts.json',contracts],['requirement-coverage.json',coverage]])await fs.writeFile(`${task}/${name}`,JSON.stringify(data,null,2)+'\n');
 const manifest=await load('generation-input-manifest.json');for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(`${task}/generation-input-manifest.json`,JSON.stringify(manifest,null,2)+'\n');
 console.log(JSON.stringify({端:slug,局部修正契约:changed.size}));
}
await fs.writeFile(`${family}/contract-correction-record.json`,JSON.stringify({修正原因:'单条质量门禁发现数据前提缺失、子项合并及算式表述问题；返回当前源规则修正，未缩小范围',变更:changes},null,2)+'\n');
