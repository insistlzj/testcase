import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='admin-live-type.html'||r.条款!=='全部必填，同语言不可重复')return [];
 const values=['类型甲','TypeAlpha','TipeAlpha','JenisAlpha'],labels=['中文','英语','印尼语','马来语'];
 const proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]&&x.条款==='新建或编辑 -> 保存四语和状态').flatMap(x=>x.来源);
 return labels.map((lang,i)=>({执行角色:'具有直播类型维护权限的平台管理员A1本人',目标端:'管理后台',入口:page.file,验证子项:`直播类型${lang}空值不能覆盖原值`,场景:`验证T1仅清空${lang}名称时不能保存缺少必填项的配置`,用例类型:'输入校验',用例契约:{前置条件:['A1本人正常登录并有直播类型维护权限；T1(ID1001)已保存四语名称依次类型甲、TypeAlpha、TipeAlpha、JenisAlpha，状态启用','全局无其他类型名称冲突，没有并发配置变更；保存与重新查询服务正常，其他三个语言名称均保持原值'],操作步骤:['点击T1编辑入口',`清空${lang}名称输入框`,'点击保存按钮','刷新当前直播类型列表','点击T1编辑入口',`查看已保存${lang}名称`],预期结果:[`T1已保存${lang}名称仍为${values[i]}`]},入口证据:proof}));
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-live-type-required.mjs`)}));
