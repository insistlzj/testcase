import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(page.endName!=='用户App'||!['user-home.html','host-home.html'].includes(r.页面[0]))return [];
 const host=r.页面[0]==='host-home.html',who=host?'主播H1':'普通用户U2',id=host?'2101':'2002',name=host?'Alpha2101':'Alpha2002';
 const pre=[`普通用户U1(ID2001)本人正常登录，当前查看${who}(ID${id},${name})的${host?'主播':'用户'}主页；账号及社交查询正常，无并发关系、昵称或身份变化`,`${who}当前粉丝仅为U3(ID2003,Beta2003)和U4(ID2004,Beta2004)，已取消关注的U6及仅为好友的U7不属于当前粉丝；${who}当前关注仅有U5(ID2005,Beta2005)，未关注U3或U4；U1自身粉丝及关注为其他不同账号，不作为本次对象`];
 const make=(point,target,steps,result,extra=[])=>({执行角色:'普通用户U1本人',目标端:'用户App',页面:[target],入口:index.页面[target].file,入口证据:currentPageEvidence([r.页面[0],target]),验证子项:point,场景:'验证查看其他账号主页时关系数据及举报返回保留原对象',用例类型:'业务流程',用例契约:{前置条件:[...pre,...extra],操作步骤:steps,预期结果:[result]}});
 if(['BR-F0E998662933F0','BR-32AB5147DC7F35'].includes(r.规则标识))return [make(`${who}主页粉丝数不混好友与已取消账号`,r.页面[0],[`进入${who}(ID${id})主页`,'查看当前主页粉丝数量'],'当前主页粉丝数量为2')];
 if(['BR-688C651236680D','BR-D93574A3433554'].includes(r.规则标识))return [make(`${who}主页关注数不采用粉丝数量`,r.页面[0],[`进入${who}(ID${id})主页`,'查看当前主页关注数量'],'当前主页关注数量为1')];
 if(['BR-21AC6EFEB2BB14','BR-24801850BF72C5'].includes(r.规则标识))return ['粉丝','关注'].flatMap(kind=>{const steps=[`进入${who}(ID${id})主页`,`点击${kind}数量入口`];return [make(`${who}主页${kind}入口只取所选账号关系`,'follower-list.html',[...steps,'查看当前列表账号ID集合'],kind==='粉丝'?'当前粉丝列表账号ID集合仅为2003及2004':'当前关注列表账号ID集合仅为2005'),make(`${who}主页${kind}列表返回保留原对象`,r.页面[0],[...steps,'点击返回入口','查看返回主页昵称'],`返回主页昵称为${name}`)];});
 if(['BR-5F477943128F5F','BR-AE2F5958DB8D14'].includes(r.规则标识))return ['返回来源页','取消'].map(action=>make(`${who}举报${action}回到原对象`,r.页面[0],[`进入${who}(ID${id})主页`,'点击更多按钮','点击举报按钮',`点击举报页${action}入口`,'查看返回主页昵称'],`返回主页昵称为${name}`,['本条未提交举报，仅验证从本次主页进入举报页后的返回路径']));
 return [];
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-home-relation-lists-and-report-return.mjs`)));
