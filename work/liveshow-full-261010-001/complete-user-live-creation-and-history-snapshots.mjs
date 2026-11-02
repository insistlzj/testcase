import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(!['start-live-settings.html','live-records.html','live-end-host.html'].includes(r.页面[0])||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const proof=extraction.规则.filter(x=>['start-live-settings.html','host-center.html','live-room-host.html','live-room-host-ticket.html','live-room-host-password.html','live-end-host.html','live-records.html'].includes(x.页面[0])&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源);
 const make=(point,kind,steps,result)=>({执行角色:'主播H1本人',目标端:'用户App',页面:['live-records.html'],入口:index.页面['live-records.html'].file,验证子项:point,场景:'验证本人实际开播形成独立场次及历史配置快照',用例类型:'业务流程',入口证据:proof,用例契约:{前置条件:[`主播H1本人已登录，账号可用、G1公会有效、主播认证通过，平台及公会直播权限均开启；与G1本次关系自2026年10月1日起持续有效；H1当前没有直播或连麦，相机和麦克风权限已授予，推流及场次服务正常；本条执行日期为2026年10月13日，执行期间没有并发权限、类型、价格或关系变更`,
 `H1本次关系已有且仅有10月12日已结束场次S0，实际ID已记录为ID0；旧主题旧甲、封面J1.jpg、分类C1旧类甲、房型${kind==='普通房'?'门票房':'普通房'}；所有旧快照已记录；本条新主题新乙，使用Cover1.jpg为新封面；两张素材内容不同`,
 '平台已启用C1旧类甲和C2新类乙；普通房、门票房、密码房开关均开启；门票档位P2价格20金币处于启用状态，密码房使用本条有效密码1234；本条不限制仅粉丝团成员进入'],操作步骤:steps,预期结果:[result]}});
 const run=(kind,title='新乙')=>['进入本人主播中心','点击开始直播入口','点击修改主题入口','清空直播主题输入框',`输入直播主题${title}`,'点击主题保存按钮','点击修改封面入口','在系统照片选择器中选择Cover1.jpg','点击分类入口','选择C2新类乙','点击房型入口',`选择${kind}`,...(kind==='门票房'?['选择启用门票价格档位P2']:kind==='密码房'?['输入房间密码1234']:[]),'点击房型确认按钮','点击开始直播按钮','等待3秒开播倒计时结束并进入本人直播页','点击结束直播入口','点击结束直播确认按钮','点击返回主播中心入口'];
 const records=['点击直播记录入口','点击快捷日期入口','选择本月范围'];
 const snapshot=(old)=>['普通房','门票房','密码房'].flatMap(kind=>Object.entries({主题:old?'旧甲':'新乙',封面:old?'J1.jpg':'Cover1.jpg',分类:old?'C1旧类甲':'C2新类乙',房型:old?(kind==='普通房'?'门票房':'普通房'):kind}).map(([field,value])=>make(`${kind}新开播${old?'保留S0':'保存本次'}${field}` ,kind,[...run(kind),...records,`查看${old?'ID0旧场次S0':'主题新乙的新场次'}记录的${field}`],`${old?'S0旧记录':'本次新记录'}${field}为${value}`)));
 if(r.页面[0]==='live-end-host.html'&&r.条款==='结束后关闭当前场次')return ['普通房','门票房','密码房'].map(kind=>make(`${kind}主动结束本次记录结束时间非空`,kind,[...run(kind),...records,'查看主题新乙新场次记录的结束时间'],'本次新记录结束时间非空'));
 if(r.条款==='每次开播创建新的直播场次')return [...['普通房','门票房','密码房'].map(kind=>make(`${kind}本次场次ID不沿用S0`,kind,[...run(kind),...records,'查看主题新乙的新记录场次ID','对比本次ID与旧场次ID0'],'本次新记录场次ID不同于ID0')),make('连续两次普通房开播使用不同场次ID','普通房',[...run('普通房','新乙一'),...run('普通房','新乙二'),...records,'查看主题新乙一记录的场次ID','查看主题新乙二记录的场次ID','对比两笔新场次ID'],'新乙一与新乙二记录的场次ID不同')];
 if(r.条款==='主题、封面、分类、房型、门票和密码均保存到本场，不覆盖历史场次')return [...snapshot(false),...snapshot(true)];
 if(r.条款==='每场记录保存开播时的主题、封面、分类、房型和准入配置快照，历史记录不随当前设置变更')return snapshot(true);
 if(r.条款==='属于本次直播场次'&&['封面','直播主题'].includes(r.字段)){const field=r.字段==='封面'?'封面':'主题';return [...snapshot(false),...snapshot(true)].filter(p=>p.验证子项.endsWith(field));}
 return [];
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-live-creation-and-history-snapshots.mjs`)}));
