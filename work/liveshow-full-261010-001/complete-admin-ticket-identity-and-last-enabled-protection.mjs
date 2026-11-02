import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,index){
 if(page.endName!=='管理后台'||!['BR-DAFB761604EAB4','BR-F688F1240C19BF'].includes(r.规则标识))return [];
 const base={执行角色:'平台管理员A1',目标端:'管理后台',页面:r.页面,入口:page.file,入口证据:currentPageEvidence(['admin-ticket-price-level.html','admin-ticket-price-level-detail.html'])};
 if(r.规则标识==='BR-DAFB761604EAB4')return [{...base,验证子项:'新增门票档位获得不重复非空ID',场景:'验证合法新增价格档位获得系统独立标识',用例类型:'业务流程',用例契约:{前置条件:['A1已正常登录并有门票档位维护权限；查询与保存服务正常，无并发创建；当前全系统只有启用档位L1(ID1001，价格20，排序2)与L2(ID1002，价格30，排序3)，价格10尚未使用'],操作步骤:['进入门票价格档位列表','点击新增价格档位','输入门票价格10','输入排序1','选择启用状态','点击保存按钮','进入门票价格档位列表','查看当前三个档位ID'],预期结果:['当前三个档位的ID为三个互不相同的非空标识']}}];
 return [{...base,验证子项:'最后启用门票档位停用显示阻止提示',场景:'验证仅剩一个启用档位时保存停用设置被明确提示',用例类型:'异常用例',用例契约:{前置条件:['A1已正常登录并有门票档位维护权限；查询与保存服务正常，无并发启停；全系统仅L1(ID1001，价格20，排序1)启用，L2(ID1002，价格30，排序2)已停用'],操作步骤:['进入门票价格档位列表','点击L1编辑入口','选择停用状态','点击保存按钮','查看本次停用校验提示'],预期结果:['显示阻止停用最后一个启用档位的提示']}}];
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-ticket-identity-and-last-enabled-protection.mjs`)));
