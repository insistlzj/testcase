import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(!['admin-ticket-price-level.html','admin-ticket-price-level-detail.html'].includes(r.页面[0]))return [];
 const base=['平台管理员A1本人正常登录且具有门票档位编辑权限；档位L1(ID1001)价格10金币、排序1、启用，L2(ID1002)价格20金币、排序2、启用；全局不存在价格1或30金币的其他档位','保存服务与网络正常，无并发价格、排序或状态修改，本条只编辑指定档位'];
 const proof=extraction.规则.filter(x=>/admin-ticket-price-level/.test(x.页面[0])&&/编辑 ->|保存 ->|至少保留|其他启用/.test(x.条款)).flatMap(x=>x.来源);
 const make=(point,pre,steps,result,observation=r.页面[0])=>({执行角色:'具有门票档位编辑权限的平台管理员A1本人',目标端:'管理后台',入口:page.file,页面:[observation],验证子项:point,场景:`验证A1编辑门票价格档位时的${point}`,用例类型:'逻辑校验',用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]},入口证据:proof});
 if(r.条款==='保存 -> 校验价格唯一、排序和至少一个启用档位 -> 更新')return [
 ...[1,30].map(n=>make(`门票合法价格${n}保存后可读取`,['A1当前编辑L1，L2仍启用'],[`输入L1价格${n}`,'输入排序1','点击保存按钮','点击返回门票价格档位入口','查看L1门票价格'],`L1价格为${n}金币`,'admin-ticket-price-level.html')),
 make('保留另一启用档位时可停用L1',['A1当前编辑L1，L2仍启用'],['点击启用状态，取消L1启用','点击保存按钮','点击返回门票价格档位入口','查看L1状态'],'L1状态为停用','admin-ticket-price-level.html'),
 make('合法排序保存后按新顺序展示',['A1当前编辑L1，L2仍排序2'],['输入L1排序3','点击保存按钮','点击返回门票价格档位入口','查看价格档位顺序'],'档位顺序为L2、L1','admin-ticket-price-level.html')];
 if(r.条款==='停用时须保证仍有其他启用档位')return [make('最后启用档位停用失败仍启用',['与基础数据不同，本条开始时L2已停用，L1是唯一启用档位；A1当前编辑L1'],['点击启用状态，取消L1启用','点击保存按钮','点击返回门票价格档位入口','查看L1已保存状态'],'L1已保存状态仍为启用','admin-ticket-price-level.html')];
 if(r.条款==='必填正整数金币，全局不重复')return [make('门票价格为空不改变原价格',['A1当前编辑L1'],['清空门票价格输入框','点击保存按钮','点击返回门票价格档位入口','查看L1门票价格'],'L1已保存价格仍为10金币','admin-ticket-price-level.html')];
 if(r.条款==='必填正整数')return [make('门票排序为空不改变原排序',['A1当前编辑L1'],['清空排序输入框','点击保存按钮','点击返回门票价格档位入口','查看L1排序'],'L1已保存排序仍为1','admin-ticket-price-level.html')];
 if(r.条款==='编辑 -> 详情')return [make('门票档位编辑保留选中ID',[],['点击L2编辑入口','查看详情档位ID'],'详情档位ID为1002','admin-ticket-price-level-detail.html')];
 if(r.条款==='新建系统生成，编辑只读')return [make('门票档位编辑ID只读',['A1当前编辑L1'],['查看档位ID字段的编辑能力'],'档位ID1001只读')];
 return [];
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-ticket-level-results.mjs`)}));
