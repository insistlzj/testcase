import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',script=family+'/complete-current-user-guild-timeline-fields.mjs';
await verifyMainBasis(process.cwd(),'liveshow-proto');
const views=[
 {view:'入会申请中',type:'加入',state:'待审核',relation:'申请中',joined:false},
 {view:'已加入',type:'加入',state:'平台通过',relation:'已加入',joined:true},
 {view:'入会已驳回',type:'加入',state:'公会驳回',relation:'已驳回',joined:false},
 {view:'入会已失效',type:'加入',state:'已失效',relation:'已失效',joined:false},
 {view:'退会申请中',type:'退出',state:'待审核',relation:'已加入',joined:true},
 {view:'退会已驳回',type:'退出',state:'驳回',relation:'已加入',joined:true},
 {view:'退会已失效',type:'退出',state:'已失效',relation:'已退出',joined:false},
 {view:'已退出',type:'退出',state:'通过',relation:'已退出',joined:false}
];
function author(r,page){
 const supported=['BR-2F819D9D2BEEF5','BR-0CFF66AB60C1AF','BR-E2E135A12254F5','BR-01EFFDB12F791C','BR-10E59C90196660','BR-F426BF4DCCD230','BR-862E0C6ACAF4AF'];
 if(!supported.includes(r.规则标识))return [];
 const proof=currentPageEvidence(['guild-detail.html','guild-application-records.html']);
 const make=(v,point,extra,steps,result)=>({执行角色:v.joined?'主播U1本人':'普通用户U1本人',目标端:'用户App',页面:['guild-detail.html'],入口:page.file,验证子项:point,场景:'验证本人公会申请时间轴逐笔记录的字段及展开状态',用例类型:'功能需求',入口证据:proof,用例契约:{前置条件:['U1(ID1001)本人正常登录，当前中文，业务时间2026年10月14日15:00；当前查看本人申请过的公会G1(ID3001)，没有并发审核、关系、资料或权限变更','G1与U1存在历史加入申请J0：2026年9月1日10:00提交，9月2日11:00平台通过；对应退出申请L0于9月30日12:00通过；本轮加入申请J1于10月1日10:00提交，姓名申请甲、电话+6281234567890；每笔历史记录与提交时资料保持完整','当前处于'+v.view+'视图，U1与G1的当前关系为'+v.relation+'；'+(v.type==='加入'?'J1当前处理状态为'+v.state:'J1已平台通过，退出申请L1于10月14日10:00提交，当前处理状态为'+v.state)+'；当前'+(v.joined?'仍有主播身份':'没有主播身份'),...extra],操作步骤:['进入本人我的公会页','点击G1公会卡片进入详情',...steps],预期结果:[result]}});
 const out=[];
 if(r.规则标识==='BR-2F819D9D2BEEF5')for(const v of views){const record=v.type==='加入'?'10月1日10:00提交的J1':'10月14日10:00提交的L1';const meaning=v.state==='待审核'?'审核中':/驳回/.test(v.state)?'已驳回':v.state==='已失效'?'已失效':'已通过';out.push(make(v,v.view+'申请类型',[],['查看'+record+'的申请类型'],'该笔时间轴卡片的申请类型为'+v.type+'申请'));out.push(make(v,v.view+'单笔处理状态',[],['查看'+record+'的处理状态'],'该笔'+v.type+'申请卡片显示'+meaning+'的处理状态'));
 }
 if(r.规则标识==='BR-0CFF66AB60C1AF')for(const v of [views[1],views[2],views[5],views[7]]){const record=v.type==='加入'?'J1':'L1',time=v.type==='加入'?'02/10/2026 11.00':'14/10/2026 11.00';out.push(make(v,v.view+'有处理时间显示',['当前'+record+'已处理，已记录的处理时间为'+time],['查看'+record+'申请卡片的处理时间'],'该笔申请显示处理时间'+time));out.push(make(v,v.view+'未记录处理时间隐藏',['当前'+record+'为已处理的历史申请，但保存的数据中处理时间为空，未用本机当前时间补齐该字段'],['查看'+record+'申请卡片的处理时间字段'],'该笔申请不显示处理时间字段'));}
 if(r.规则标识==='BR-E2E135A12254F5')out.push(make(views[1],'加入申请无原因时隐藏',['J1申请原因为空'],['查看J1申请卡片的申请原因字段'],'J1申请卡片不显示申请原因字段'));
 if(r.规则标识==='BR-01EFFDB12F791C')for(const v of [views[3],views[6]]){const join=v.type==='加入',record=join?'J1':'L1',reason=join?'申请公会已停用':'主播已被公会移除';const extra=[join?'J1在公会已通过、平台终审待审核时，G1于10月14日11:00被停用，J1随之失效':'L1待审核时，公会长于10月14日11:00移除U1主播，L1随之失效；当前公会关系已退出'];out.push(make(v,v.view+'失效原因',extra,['查看'+record+'申请卡片的失效原因'],'失效原因为“'+reason+'”'));out.push(make(v,v.view+'失效时间',extra,['查看'+record+'申请卡片的失效时间'],'失效时间为14/10/2026 11.00'));}
 if(r.规则标识==='BR-10E59C90196660')for(const v of views)for(const id of ['J0','J1'])out.push(make(v,v.view+id+'资料默认收起',[],['查看'+id+'加入申请卡片的申请资料状态'],'该笔加入申请的申请资料为收起状态'));
 if(r.规则标识==='BR-F426BF4DCCD230'){
  const v=views[1];out.push(make(v,'展开J1资料',[],['点击J1加入申请卡片的申请资料按钮','查看J1申请资料状态'],'J1申请资料为展开状态'));
  out.push(make(v,'再次点击J1资料收起',[],['点击J1加入申请卡片的申请资料按钮','再次点击J1申请资料按钮','查看J1申请资料状态'],'J1申请资料为收起状态'));
  out.push(make(v,'展开J1不展开J0',[],['点击J1加入申请卡片的申请资料按钮','查看J0申请资料状态'],'J0申请资料仍为收起状态'));
  out.push(make(v,'收起J1不收起J0',[],['点击J0加入申请卡片的申请资料按钮','点击J1加入申请卡片的申请资料按钮','再次点击J1申请资料按钮','查看J0申请资料状态'],'J0申请资料仍为展开状态'));
 }
 if(r.规则标识==='BR-862E0C6ACAF4AF')for(const v of views)for(const [field,value] of [['姓名','申请甲'],['电话','+6281234567890']]){
  const extra=['当前账号昵称已改为个人乙，绑定电话已改为+6281234567891；J1提交时姓名及电话快照不改变，不把昵称当作申请姓名'];
  out.push(make(v,v.view+'申请'+field+'只读',extra,['点击J1加入申请卡片的申请资料按钮','查看J1申请资料中的'+field+'输入状态'],'J1申请资料中的'+field+'不可编辑'));
  out.push(make(v,v.view+'申请'+field+'快照值',extra,['点击J1加入申请卡片的申请资料按钮','查看J1申请资料中的'+field+'值'],'J1申请资料中的'+field+'值为'+value));
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(family+'/user',author,script)));
