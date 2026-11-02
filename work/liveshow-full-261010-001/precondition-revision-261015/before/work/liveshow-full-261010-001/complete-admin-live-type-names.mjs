import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='admin-live-type.html')return [];
 const labels=['中文','英语','印尼语','马来语'],a=['类型甲','TypeAlpha','TipeAlpha','JenisAlpha'],b=['类型乙','TypeBeta','TipeBeta','JenisBeta'],next=['类型丙','TypeGamma','TipeGamma','JenisGamma'];
 const pre=['平台管理员A1本人正常登录，具有直播类型维护权限，当前类型T1(ID1001)四语名称依次为类型甲、TypeAlpha、TipeAlpha、JenisAlpha，启用；T2(ID1002)依次为类型乙、TypeBeta、TipeBeta、JenisBeta，启用','全局不存在其他类型，未引用这些类型的新开播请求及并发名称变更；保存查询服务与网络正常'];
 const proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]&&x.条款==='新建或编辑 -> 保存四语和状态').flatMap(x=>x.来源);
 const make=(point,steps,result)=>({执行角色:'具有直播类型维护权限的平台管理员A1本人',目标端:'管理后台',入口:page.file,验证子项:point,场景:`验证A1编辑T1直播类型时的${point}`,用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:['点击T1编辑入口',...steps,'点击保存按钮','重新打开T1编辑入口',`查看T1${labels.find(l=>point.includes(l))||'启用状态'}字段`],预期结果:[result]},入口证据:proof});
 if(r.条款==='全部必填，同语言不可重复')return labels.map((lang,i)=>make(`直播类型${lang}重名不覆盖原值`,[`输入${lang}名称${b[i]}`],`T1已保存${lang}名称仍为${a[i]}`));
 if(r.条款==='新建或编辑 -> 保存四语和状态')return [...labels.map((lang,i)=>make(`直播类型${lang}新名称保存`,[`输入${lang}名称${next[i]}`],`T1已保存${lang}名称为${next[i]}`)),make('直播类型停用状态保存',['点击启用状态，取消启用'],'T1已保存状态为停用')];
 return [];
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-live-type-names.mjs`)}));
