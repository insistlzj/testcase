import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 const key=r.页面[0],out=[],label={'guild-member-list.html':'主播列表','guild-host-list.html':'主播业绩列表','guild-host-summary.html':'主播业绩汇总'}[key];
 const add=(point,pre,steps,result)=>out.push({执行角色:'公会长C1本人',目标端:'公会App',入口:page.file,入口证据:currentPageEvidence([key]),验证子项:point,场景:`验证${label}的${point}`,用例类型:'功能需求',用例契约:{前置条件:['公会长C1本人正常登录，当前只管理启用公会G1，具备本条列表查询权限；无并发公会关系、账号资料或统计数据变更',...pre],操作步骤:steps,预期结果:[result]}});
 if(['BR-6BF866BCAA93FD','BR-E117ACAED52699','BR-C66408BC1FAEEF'].includes(r.规则标识))add(`${label}头像采用主播当前生效资料`,['H1(ID500001)是G1在会主播；入会时头像使用本轮guild/test-fixtures/photo.jpg，当前审核后生效头像使用本轮guild/test-fixtures/P1.jpg，两者内容不同；H1在所选统计日期内有正常直播及业绩数据'],[`进入本公会${label}`,'查看H1卡片头像'],'H1卡片头像为当前生效的本轮P1.jpg');
 if(r.规则标识==='BR-1C80795D366CCA')add('主播列表加入时间采用本次关系生效日期',['H1(ID500001)最初于2025年10月10日加入G1，后来退会；本次重新申请经公会及平台审核通过，于2026年10月12日09:30重新加入G1，当前在会；本次关系生效记录可核对，业务时区一致'],['进入本公会主播列表','点击在会Tab','查看H1本次加入时间'],'H1加入日期为本次公会关系生效的2026年10月12日');
 const searchData='G1在会主播H1昵称Alpha、ID1001，H2昵称Beta、ID1002；G1历史退会主播H3昵称Alpha-old、ID1003；G2在会主播H4昵称Alpha-other、ID1004；U1从未成为主播';
 if(r.规则标识==='BR-7C065E233C1464')for(const [point,tab,word,result]of [['昵称搜索与退会条件取交集','已退会','Alpha','H3'],['主播ID搜索与在会条件取交集','在会','100','H1、H2']])add(point,[searchData],['进入本公会主播列表',`点击${tab}Tab`,`输入搜索关键词“${word}”`,'查看当前主播列表账号集合'],`当前主播列表账号集合仅为${result}`);
 if(r.规则标识==='BR-C07A7C1CB04CE9')for(const [point,word]of [['主播业绩按完整昵称查找','Alpha'],['主播业绩按完整ID查找','1001']])add(point,['所选当前日期范围内G1在会主播H1昵称Alpha、ID1001，H2昵称Beta、ID1002，均有可查询业绩；无其他同名账号，也无其他公会对象可作为本条操作对象'],['进入本公会主播业绩列表',`输入搜索关键词“${word}”`,'查看当前主播业绩列表账号集合'],'当前主播业绩列表账号集合仅为H1');
 if(r.规则标识==='BR-80E9B63DB6828C')for(const state of ['已通过','已驳回'])add(`退会列表展示本次${state}审核结果`,[`H1(ID500001)原为G1主播，其本次退会申请L1已由G1公会审核为${state}；原申请及处理记录可供核对，未进入平台审核`,state==='已通过'?'H1现已退出G1且失去主播身份，L1保留为G1本次退会历史记录':'H1现仍是G1在会主播，本次退会申请L1已结束'],['进入本公会退会申请列表',`点击${state}Tab`,'查看H1本次退会申请L1的状态'],`L1退会申请状态显示${state}`);
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-current-host-avatar-and-search-fields.mjs`)));
