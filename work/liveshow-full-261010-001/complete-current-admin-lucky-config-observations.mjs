import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',script=family+'/complete-current-admin-lucky-config-observations.mjs';
await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 const proof=currentPageEvidence(['admin-lucky-gift-config.html','admin-lucky-gift-detail.html']);
 const base=['具备幸运礼物配置权限的平台管理员P1本人正常登录管理后台，当前中文；配置读写及资源服务正常，无并发配置修改','当前唯一幸运礼物L1(ID8001)四语名称和图标配置合法，单次消耗3金币、开奖次数1、单价3金币；有0金币和1金币两个不同奖励档位，概率合计100%，配置已成功保存；本条不操作实际赠送、返奖或钱包流水'];
 const add=(point,pre,steps,result)=>({执行角色:'平台管理员P1本人',目标端:'管理后台',页面:['admin-lucky-gift-config.html'],入口:page.file,验证子项:point,场景:'验证幸运礼物配置当前字段及维护入口',用例类型:'逻辑校验',入口证据:proof,用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]}});
 if(r.规则标识==='BR-EF5F788A9DFFBF')return [add('全局幸运礼物收益默认比例',['环境首次初始化全局幸运礼物收益配置，未人工保存任何收益比例；本条验证已确认默认值，不将原型示例输入当作默认规则'],['进入幸运礼物配置列表','查看幸运礼物收益比例字段'],'幸运礼物收益比例数值为1%')];
 if(r.规则标识==='BR-8BBC2B83566020')return [add('点击编辑允许修改收益比例',['当前全局收益比例1%，页面尚未进入编辑状态'],['进入幸运礼物配置列表','点击收益比例旁的编辑按钮','查看幸运礼物收益比例输入框是否可编辑'],'幸运礼物收益比例输入框可编辑'),add('点击编辑切换收益保存按钮',['当前全局收益比例1%，页面尚未进入编辑状态'],['进入幸运礼物配置列表','点击收益比例旁的编辑按钮','查看该比例操作按钮文字'],'比例操作按钮文字为保存')];
 if(r.规则标识==='BR-C3EA0127C8E0BD')return [add('列表编辑带入所选幸运礼物',['L1未被删除且查询结果只有ID8001的一行'],['进入幸运礼物配置列表','点击ID8001礼物行的编辑入口','查看幸运礼物配置详情中的礼物ID'],'配置详情的礼物ID为8001')];
 if(r.规则标识==='BR-B0E0B336D468C1')return [[0,'0'],[33,'11'],[34,'11.4'],[50,'16.7']].map(([probability,rtp])=>add('幸运礼物RTP一金币档概率'+probability,['L1的1金币档概率为'+probability+'%，0金币档概率为'+(100-probability)+'%；当前配置已完成公式校验并成功保存，列表已读取该版本；RTP为1乘以概率比例除以3再乘100%，超过一位小数向上取整，不以实际随机开奖结果替代配置理论值'],['进入幸运礼物配置列表','查看ID8001礼物行的RTP'],'L1的RTP数值为'+rtp+'%'));
 return [];
}
console.log(JSON.stringify(await publishSourceContracts(family+'/admin',author,script)));
