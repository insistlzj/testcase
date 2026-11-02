import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(page.endName!=='管理后台'||r.规则标识!=='BR-237BAA8A69AC56')return [];
 return [{执行角色:'平台管理员A1本人',目标端:'管理后台',页面:r.页面,入口:page.file,入口证据:currentPageEvidence(['admin-lucky-gift-config.html','admin-lucky-gift-detail.html']),验证子项:'幸运配置保存后保留向上取整RTP33.4',场景:'验证保存前自动校验的RTP计算结果可以回读',用例类型:'逻辑校验',用例契约:{前置条件:['A1正常登录且有幸运礼物配置保存权限；L1(ID1001)四语名称、排序及图标均合法完整，图标为本轮截图甲.jpg，特效选填；本条只编辑价格、开奖次数和奖励概率，保存及查询服务正常，无并发修改','L1原单次消耗10金币、开奖次数1、奖励档0金币及1金币，概率分别100%和0%，已保存RTP为0%；本次使用同样两档，不存在未列明档位'],操作步骤:['进入幸运礼物列表','点击L1编辑入口','清空单次消耗输入框','输入单次消耗3金币','清空开奖次数输入框','输入开奖次数1','清空0金币档概率','输入0金币档概率0%','清空1金币档概率','输入1金币档概率100%','点击保存按钮','重新进入L1幸运礼物详情','查看重新读取的RTP配置值'],预期结果:['L1已保存RTP为33.4%']}}];
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-saved-rounded-rtp.mjs`)));
