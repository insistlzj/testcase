import fs from'node:fs/promises';import{publishSourceContracts}from'./source-contract-publisher.mjs';import{currentDesign}from'./reviewed-current-design.mjs';import{runGeneratorPreflight,assertGeneratorPreflightCurrent}from'../../scripts/generator-preflight.mjs';import{fingerprint}from'../../scripts/requirement-traceability.mjs';
const b='work/liveshow-regenerate-261015-001',preflight=await runGeneratorPreflight(process.cwd()),prior=JSON.parse(await fs.readFile(b+'/guild/independent-source-contracts.json')),ready=new Set(prior.场景契约.filter(p=>!p.尚缺内容?.length&&p.用例契约).flatMap(p=>p.规则标识));
function author(r,page,extraction){
 if(!['guild-switch.html','guild-member-list.html','guild-notifications.html','guild-notification-detail.html','guild-profile.html'].includes(r.页面[0])||ready.has(r.规则标识))return[];
 const rows=[],open=`进入${page.name}`,login='公会长已登录并选择当前可管理公会，已记录该公会实际ID';
 const add=(description,point,pre,steps,result)=>rows.push({description,point,pre:[login,...pre],steps:[open,...steps],result});
 if(r.规则标识==='BR-4EC8CF0B967989')add('验证选择公会页标明当前登录公会长身份','登录账号执行角色',[],['查看当前登录角色'],'当前登录角色为公会长');
 if(r.规则标识==='BR-D9E5AFD5605586')for(const field of ['标识','名称','ID'])add(`验证可选公会${field}属于实际管理对象`,'可管理公会身份映射',[`当前账号可管理两个启用公会，已分别记录不同的实际${field}`],[`查看两张公会卡片${field}`],`两张卡片各显示对应已记录的公会${field}`);
 if(r.规则标识==='BR-C5FC5A77DECF46')add('验证未选中的启用公会不标为当前公会','当前选择与启用状态分离',['当前账号管理两个启用公会，已记录实际ID，已选中第一个'],['查看第二个公会的选择状态'],'第二个公会显示选择入口');
 if(r.规则标识==='BR-659B95D76A88F5')add('验证已停用公会不进入可选择集合','管理公会启用过滤',['当前账号可管理两个公会，第一公会当前启用且已选中，第二公会当前已停用，已记录两个实际ID'],['查看可选公会ID集合'],'可选公会ID集合仅包含第一个已启用公会');
 if(r.规则标识==='BR-4D5BBC80A03ACA')for(const [tab,count]of [['在会',2],['已退会',1]])add(`验证${tab}标签人数按本公会关系统计`,'关系状态人数集合',['当前公会只有两名在会主播、一名不同的历史退会主播；另有其他公会主播，不属于当前公会'],[`查看${tab}标签人数`],`${tab}标签人数为${count}人`);
 if(r.规则标识==='BR-7C065E233C1464')for(const field of ['名称','ID'])add(`验证主播列表使用${field}片段匹配当前状态`,'模糊查询与关系状态交集',[`已记录当前公会在会和已退会主播不同的实际${field}，并记录一个处于${field}中间的检索片段及当前在会集合中匹配该片段的主播ID集合`],['切换在会',`输入已记录的${field}检索片段`,'查看主播ID集合'],'主播ID集合与已记录的在会匹配集合一致');
 if(r.规则标识==='BR-6BF866BCAA93FD')for(const field of ['头像','名称'])add(`验证主播列表显示当前账号${field}`,'当前账号资料映射',[`当前列表包含目标主播，已记录其当前${field}，与旧资料不同`],[`查看目标主播${field}`],`目标主播${field}为已记录的当前账号资料`);
 if(r.规则标识==='BR-99CDFE2CFCFAFD')add('验证主播列表按唯一ID区分同名账号','主播账号身份识别',['当前公会两名在会主播名称相同，已记录不同的实际ID'],['切换在会','查看两名主播ID'],'两名主播各显示对应已记录的实际ID');
 if(r.规则标识==='BR-1C80795D366CCA')add('验证重复加入公会后的加入时间取本次生效日期','当前关系与首次加入时间分离',['目标主播曾退会后再次审核通过加入当前公会，已记录不同的首次与本次关系生效日期'],['切换在会','查看目标主播加入时间'],'加入时间为已记录的本次公会关系生效日期');
 if(r.规则标识==='BR-2D05CAF6BEFA57')for(const tab of ['在会','已退会'])add(`验证${tab}列表只纳入当前公会对应关系主播`,'公会与关系状态双重归属',[`已记录当前公会${tab}主播实际ID集合，另有仅属于其他公会的主播`],[`切换${tab}`,'查看主播ID集合'],`主播ID集合与已记录的当前公会${tab}集合一致`);
 if(r.规则标识==='BR-E4B11A9F089FD8')add('验证没有主播关系的普通用户不进入主播列表','普通账号与主播身份隔离',['已记录一个当前平台普通用户实际ID，该账号未认证为主播且没有当前或历史公会主播关系'],['切换在会','输入已记录的普通用户完整ID','查看主播列表'],'主播列表为空');
 if(r.规则标识==='BR-EE30C27962DEAC')for(const tab of ['在会','已退会'])add(`验证搜索同名主播时${tab}状态限制同时生效`,'搜索与关系状态条件交集',['当前公会在会主播名称海风甲、已退会主播名称海风乙，另有在会主播名称山河丙，已记录三者实际ID'],[`切换${tab}`,'输入名称片段海风','查看主播ID集合'],`主播ID集合仅包含已记录的海风${tab==='在会'?'甲':'乙'}`);
 if(r.规则标识==='BR-5D2D1EA30734AD')add('验证主播列表进入所点击账号详情','主播资料导航对象',['当前列表含目标主播，已记录其实际ID'],['点击目标主播','查看主播详情的主播ID'],'主播详情的主播ID为已记录的目标主播实际ID');
 if(['BR-303AB0C521E165','BR-9C08FFBA3A190B','BR-FFCEB3643FEDF3'].includes(r.规则标识)){
 const field=r.规则标识==='BR-303AB0C521E165'?'标题':r.规则标识==='BR-9C08FFBA3A190B'?'摘要':'生成时间';add(`验证系统公告列表${field}对应收到的通知`,'公告记录字段映射',[`当前公会长已收到一条实际平台系统公告，已记录该公告${field}，当前列表包含该公告`],[`查看目标公告${field}`],`目标公告${field}与已记录的对应值一致`);
 }
 if(r.规则标识==='BR-60BAA263BB1B6F')add('验证平台系统公告进入公会通知列表','通知来源范围',['当前公会长已收到一条实际平台系统公告，已记录标题和生成时间，期间无其他通知'],['查看通知记录集合'],'通知记录集合包含已记录的平台系统公告');
 if(r.规则标识==='BR-5DC0BB0809A24C')for(const type of ['入会','退会'])add(`验证新增${type}待办不重复生成通知`,'审批角标与系统公告分离',[`当前公会长通知列表原本为空；准备人员仅向当前公会新增两笔待本公会处理的${type}申请，期间没有平台系统公告及其他通知`],['查看通知记录集合'],'通知记录集合为空');
 if(['BR-D818592944A389','BR-2FBBFBB0F50565','BR-FCAC4EF967692D'].includes(r.规则标识)){
 const field=r.规则标识==='BR-D818592944A389'?'标题':r.规则标识==='BR-2FBBFBB0F50565'?'生成时间':'正文';add(`验证通知详情${field}属于已打开的系统公告`,'公告详情与列表记录关联',[`当前公会长已收到两条${field}不同的系统公告，已记录目标公告标题、生成时间及正文`],[`从通知列表点击已记录的目标公告`,`查看详情${field}`],`详情${field}与已记录的目标公告对应值一致`);
 }
 if(r.规则标识==='BR-E037215AEE5DE3')add('验证保存公会名称更新当前公会资料','公会资料保存结果',['公会长有当前公会资料编辑权限；原名称与公会资料测试甲不同，其他资料保持合法'],['输入公会名称公会资料测试甲','点击保存资料','返回公会首页','查看公会名称'],'公会名称为公会资料测试甲');
 if(r.规则标识==='BR-29904D364FB1C9'){
 add('验证保存名称不改变公会唯一ID','资料更新与公会身份分离',['公会长有当前公会资料编辑权限，已记录当前公会实际ID，其他资料保持合法'],['输入公会名称公会资料测试甲','点击保存资料','查看公会ID'],'公会ID仍为已记录的实际ID');
 add('验证保存名称不改变在会主播关系集合','公会资料与主播关系分离',['公会长有当前公会资料编辑权限，已记录当前公会在会主播实际ID集合，其他资料保持合法，期间没有入会、退会或移除'],['输入公会名称公会资料测试甲','点击保存资料','进入主播列表','切换在会','查看主播ID集合'],'主播ID集合与保存前已记录的在会集合一致');
 }
 const proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]&&['BR-659B95D76A88F5','BR-4D5BBC80A03ACA','BR-7C065E233C1464','BR-2D05CAF6BEFA57','BR-60BAA263BB1B6F','BR-5DC0BB0809A24C','BR-1CC90BA3604B9D','BR-29904D364FB1C9'].includes(x.规则标识)).flatMap(x=>x.来源);
 return rows.map(row=>currentDesign(r,page,{...row,proof,priority:'P2',priorityReason:'公会身份、主播关系、系统公告及资料保存的功能一致性',type:'功能需求',review:`直接按当前条款“${r.条款}”。当前公会标记不是启用状态；主播列表同时受当前公会关系与状态、检索条件约束，普通用户不当作在会主播。通知只采用已收到的平台系统公告，入退会待办走首页角标，不从旧Mock样例制造审批通知。标题、摘要、生成时间和正文逐项映射，不据展示文字确认真实业务状态。保存资料只验证明确更新及身份、关系不变，不假设主播直播或收益重算。`}));
}
console.log(JSON.stringify(await publishSourceContracts(b+'/guild',author,b+'/author-resumed-guild-directory-notices.mjs')));await assertGeneratorPreflightCurrent(process.cwd(),preflight);const sp=b+'/guild/semantic-scenario-designs.json',s=JSON.parse(await fs.readFile(sp));s.生成前检查={...preflight,适用设计:'当前公会目录、主播关系、公告与资料保存，不代表全部来源已完成'};await fs.writeFile(sp,JSON.stringify(s,null,2)+'\n');const mp=b+'/guild/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');
