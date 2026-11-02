import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='admin-sensitive-words-detail.html')return [];
 const pre=['平台管理员A1本人正常登录，具有敏感词编辑权限，当前编辑词条W1(ID1001)：词条测试词甲、分类广告引流、精确匹配、仅私信场景、替换内容替换甲、状态启用','另有W2(ID1002)：词条测试词乙、精确匹配、广告引流、私信场景、替换内容替换乙；不存在其他相同词条或同ID记录；保存及查询服务正常，无并发规则变更'];
 const proof=extraction.规则.filter(x=>x.页面[0]==='admin-sensitive-words.html'&&/词条内容|可多选|包含匹配|替换展示/.test(x.条款)).flatMap(x=>x.来源);
 const make=(point,steps,result)=>({执行角色:'具有敏感词编辑权限的平台管理员A1本人',目标端:'管理后台',入口:page.file,验证子项:point,场景:`验证A1保存W1敏感词配置时的${point}`,用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:[...steps,'点击保存按钮','点击返回敏感词库入口','点击W1编辑入口','查看W1本条观察字段'],预期结果:[result]},入口证据:proof});
 if(r.条款==='同匹配规则下词条不可重复')return [make('相同精确匹配词不覆盖原W1',['输入词条测试词乙'],'W1已保存词条仍为测试词甲')];
 if(r.条款==='至少选择 1 个')return [make('清空全部敏感词场景不覆盖原配置',['点击私信场景，取消当前唯一场景'],'W1已保存使用场景仍为仅私信')];
 if(r.字段==='替换内容'&&r.条款==='必填')return [make('空替换内容不覆盖原配置',['清空替换内容输入框'],'W1已保存替换内容仍为替换甲')];
 if(r.条款==='保存 -> 校验重复词、场景和替换内容 -> 更新规则')return [
 make('敏感词保存更新替换内容',['输入替换内容替换丙'],'W1已保存替换内容为替换丙'),
 make('敏感词保存保留两个使用场景',['点击公屏场景，增加公屏并保留私信'],'W1已保存使用场景为公屏和私信'),
 make('敏感词保存更新包含匹配',['选择包含匹配规则'],'W1已保存匹配规则为包含匹配'),
 make('敏感词保存更新词条分类',['选择辱骂攻击分类'],'W1已保存分类为辱骂攻击')];
 return [];
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-sensitive-rule-save.mjs`)}));
