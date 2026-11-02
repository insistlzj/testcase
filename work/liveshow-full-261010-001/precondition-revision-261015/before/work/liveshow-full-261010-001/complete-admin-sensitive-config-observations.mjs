import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(!['admin-sensitive-words.html','admin-sensitive-words-detail.html'].includes(r.页面[0]))return [];
 const list=r.页面[0]==='admin-sensitive-words.html';
 const pre=['平台管理员A1本人正常登录，具备敏感词查询和编辑权限；W1(ID6101)词条审查甲、分类违法违规、包含匹配，W2(ID6102)词条审查乙、分类辱骂攻击、精确匹配，W3(ID6103)词条审查丙、分类广告引流、包含匹配','三条规则均启用，替换内容分别为替换甲、替换乙、替换丙；W1已选公屏、私信、昵称、动态四个场景，W2及W3只选公屏；列表目前包含这些记录，无并发配置修改，保存和查询正常'];
 const proof=extraction.规则.filter(x=>['admin-sensitive-words.html','admin-sensitive-words-detail.html'].includes(x.页面[0])&&/词条|匹配|场景|替换/.test(x.条款)).flatMap(x=>x.来源);
 const make=(point,steps,result,extra=[])=>({执行角色:'维护敏感词规则的平台管理员A1本人',目标端:'管理后台',入口:page.file,验证子项:point,场景:`验证A1查看或编辑受控敏感词数据时${point}的配置结果`,用例类型:'逻辑校验',用例契约:{前置条件:[...pre,...extra],操作步骤:steps,预期结果:[result]},入口证据:proof});
 if(list&&r.条款==='词条内容和违法违规、辱骂攻击、广告引流等分类')return [make('敏感词列表词条内容对应W1',['查看列表W1词条内容'],'W1词条内容为审查甲'),...['违法违规','辱骂攻击','广告引流'].map((category,i)=>make(`敏感词列表W${i+1}分类对应实际配置`,[`查看列表W${i+1}分类`],`W${i+1}分类为${category}`))];
 if(list&&r.条款==='公屏、私信、昵称、动态，可多选')return [make('敏感词列表保留四种使用场景',['查看W1使用场景'],'W1使用场景包含公屏、私信、昵称、动态')];
 if(list&&r.条款==='包含匹配或精确匹配')return [make('敏感词列表W1采用包含匹配',['查看W1匹配规则'],'W1匹配规则为包含匹配'),make('敏感词列表W2采用精确匹配',['查看W2匹配规则'],'W2匹配规则为精确匹配')];
 if(!list&&r.字段==='敏感词 / 分类'&&r.条款==='必填')return [make('敏感词内容为空不覆盖原词',['点击W2编辑入口','清空敏感词输入框','点击保存按钮','刷新W2详情','查看当前词条'],'W2词条仍为审查乙'),make('敏感词分类未选择不覆盖原分类',['点击W2编辑入口','清空分类选择','点击保存按钮','刷新W2详情','查看当前分类'],'W2分类仍为辱骂攻击',['受控表单数据将分类置为空值；若选择控件不提供清空交互，通过同请求契约的表单校验测试准备空分类，不伪造一个分类选项'])];
 if(!list&&r.条款==='同匹配规则下词条不可重复')return [make('相同包含匹配词不覆盖原W2',['点击W2编辑入口','将W2词条改为审查甲','选择包含匹配','点击保存按钮','刷新W2详情','查看当前词条'],'W2词条仍为审查乙')];
 return [];
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-sensitive-config-observations.mjs`)}));
