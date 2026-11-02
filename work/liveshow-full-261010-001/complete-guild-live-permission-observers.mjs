import fs from 'node:fs/promises';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',states=JSON.parse(await fs.readFile(`${family}/reviewed-state-transitions.json`)).状态转换;
for(const end of ['user','admin']){
 function author(r,page){
  const user=end==='user';
  const options=user?{
   'BR-F252DE4BCB73BA':[['ST-A5FEF1599C69BA0B','公会开启权限后H1进入开播设置',['进入本人主播中心','点击开始直播按钮','查看当前页面'],'当前页面为开播设置']],
   'BR-E559DD9DE920EA':[
    ['ST-E11D52E3421C29F8','公会关闭权限后H1再次开播给出权限提示',['进入本人主播中心','点击开始直播按钮','查看本次权限提示'],'提示“直播权限已关闭，请联系公会”'],
    ['ST-E11D52E3421C29F8','公会关闭权限提示确认后H1留在主播中心',['进入本人主播中心','点击开始直播按钮','点击知道了按钮','查看当前页面'],'当前页面仍为本人主播中心'],
   ],
  }:{'BR-E24EE6D5E47ED4':[
   ['ST-A5FEF1599C69BA0B','公会开启权限后后台H1最终权限开启',['进入主播管理列表','清空主播昵称或ID输入框','输入主播ID2001','点击查询按钮','查看H1最终开播权限'],'H1最终开播权限为开启'],
   ['ST-E11D52E3421C29F8','公会关闭权限后后台H1最终权限关闭',['进入主播管理列表','清空主播昵称或ID输入框','输入主播ID2001','点击查询按钮','查看H1最终开播权限'],'H1最终开播权限为关闭'],
  ]};
  if(!options[r.规则标识])return [];
  const proof=currentPageEvidence(['host-center.html','start-live.html','guild-host-detail.html','admin-host-list.html']);
  return options[r.规则标识].map(([id,point,steps,result])=>{
   const s=states.find(s=>s.状态转换标识===id);
   return {执行角色:user?'主播H1本人':'平台管理员P1本人',目标端:user?'用户App':'管理后台',页面:r.页面,入口:page.file,入口证据:proof,验证子项:point,场景:'验证公会改变本名主播直播权限后的本端结果',用例类型:'业务流程',状态转换标识:id,状态转换:Object.fromEntries(['共同业务对象','来源状态','触发动作','执行角色','操作端','目标状态','观察端'].map(k=>[k,s[k]])),外部配合:[{角色:s.执行角色,端:s.操作端,动作:s.触发动作,时点:'本条执行者进行本端观察之前',共同对象:s.共同业务对象,证据:[...r.来源,...proof].map((_,i)=>i)}],用例契约:{前置条件:['H1(ID2001，AlphaHost)为正常已认证主播，当前有效公会为启用G1(ID3001，AlphaGuild)；平台直播权限开启，公会权限未被平台锁定；H1本人已登录且当前未直播，P1已登录且具有主播查询权限，C1为G1有效公会长','各端权限及查询服务正常，没有账号封禁、退会、移除、认证变更、并发权限变更或公会停用；后台查询没有其他生效的主播、公会或状态过滤条件',`触发前H1公会侧直播权限为${s.来源状态}；C1进入G1的H1主播详情，切换H1直播权限并完成二次确认，未改变平台权限或账号状态；本条不预设任何端的观察结果`,`外部配合：${s.触发动作}`],操作步骤:steps,预期结果:[result]}};
  });
 }
 console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-guild-live-permission-observers.mjs`)}));
}
