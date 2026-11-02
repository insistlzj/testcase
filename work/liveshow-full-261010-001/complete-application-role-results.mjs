import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const lines=(await fs.readFile('liveshow-proto/MainBasis/统一需求文档.md','utf8')).split('\n');
function author(r,page,extraction,index){
 if(page.endName!=='用户App'||!['3. 公会通过后，申请进入平台终审，此时用户尚未加入公会，也未获得主播身份。','5. 平台通过后，用户加入公会并获得主播身份。'].includes(r.条款))return [];
 const approved=r.条款.startsWith('5.'),out=[],trigger=approved?'对U1入会申请J1完成平台终审通过':'对U1入会申请J1完成公会初审通过',key=approved?'admin-host-review-detail.html':'guild-join-review-detail.html';
 let section='',proof=[];
 for(const [i,line]of lines.entries()){if(line.startsWith('## '))section=line.split(' ')[1];if(section===key&&line.startsWith('[当前批注原文]')&&/通过|二次确认/.test(line))proof.push({路径:r.来源[0].路径,SHA256:r.来源[0].SHA256,位置:`MainBasis统一需求文档.md:${i+1}`,原文:line,页面:key,证据类型:'MainBasis当前批注'});}
 if(!proof.length)throw Error('外部审核动作必须有本轮封版MainBasis详情入口');
 const pre=['执行者为普通用户U1本人(ID1001)，正常登录用户App，原无主播身份且没有已加入公会；J1为U1提交给启用公会G1的唯一处理中入会申请','J1使用已授权测试身份及证件，通过资料的准备条件已满足，本条不将证件占位图片当作身份审核通过依据',approved?'J1已经公会初审通过且待平台终审，U1账号正常，G1有效；平台和公会直播权限均开启；本条没有其他关系或权限变化':'J1当前待公会初审，U1账号正常且G1有效；本条期间平台尚未终审，没有其他申请或公会关系变化',`外部配合${approved?'平台管理员A1':'公会长C1'}${trigger}，该笔审核成功且资料已同步；观察时仍使用U1原账号会话`];
 const add=(point,dest,steps,result)=>out.push({执行角色:'用户本人',目标端:'用户App',页面:[dest],入口:index.页面[dest].file,验证子项:point,场景:`验证${approved?'平台终审':'公会初审'}通过后本人${point}的结果`,用例类型:'业务流程',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]},入口证据:[...proof,...extraction.规则.filter(x=>[dest,'profile.html','guild-management.html'].includes(x.页面[0])&&/关系状态|无主播身份|主播身份|公会|开始直播/.test(x.条款)).flatMap(x=>x.来源)],外部配合:[{角色:approved?'平台管理员':'公会长',端:approved?'管理后台':'公会App',动作:trigger,时点:'本条本人观察之前',共同对象:'U1对G1的申请J1及其身份、公会关系',证据:[r.来源.length]}]});
 add(approved?'终审通过公会关系变为已加入':'仅初审通过公会关系仍申请中','guild-application-records.html',['进入本人我的页','点击公会中心入口','点击我的公会入口','查看G1公会卡片关系状态'],approved?'G1公会卡片关系状态为已加入':'G1公会卡片关系状态为申请中');
 add(approved?'终审通过获得主播中心入口':'仅初审通过仍进入申请成为主播','host-center-pending.html',['进入本人我的页','点击开始直播入口','查看当前页面'],approved?'当前页面为主播中心':'当前页面为申请成为主播',{ });
 if(approved){out.at(-1).页面=['host-center.html'];out.at(-1).入口=index.页面['host-center.html'].file;out.at(-1).入口证据.push(...extraction.规则.filter(x=>x.页面[0]==='host-center.html'&&/主播身份|权限/.test(x.条款)).flatMap(x=>x.来源));}
 return out;
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-application-role-results.mjs`)}));
