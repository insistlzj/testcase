import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='admin-gift-detail.html'||!['正整数金币','整数，数值越大越靠前','新建时唯一，编辑时只读'].includes(r.条款))return [];
 const proof=extraction.规则.filter(x=>x.页面[0]==='admin-gift-detail.html'&&x.条款.startsWith('保存 ->')).flatMap(x=>x.来源);
 return ['普通','定制'].flatMap(kind=>{
 const pre=[`平台管理员A1本人正常登录，具有${kind}礼物编辑权限，当前查看${kind}礼物G1(ID1001)详情；四语名称礼物甲、GiftAlpha、HadiahAlpha、HadiahAlpha均已保存，图标及已有特效资源符合当前要求，状态上架，单价10金币、排序权重1`,...(kind==='定制'?['G1生效时间2026年10月13日10:00、失效时间2026年10月14日10:00，日期顺序有效']:[]),'本次保存及查询服务正常，无并发礼物配置或上下架变更；同类型G2(ID1002)单价30金币、排序权重2，不用于本条'];
 const make=(point,steps,result)=>({执行角色:`具有${kind}礼物维护权限的平台管理员A1本人`,目标端:'管理后台',入口:page.file,验证子项:`${kind}礼物${point}`,场景:`验证A1编辑${kind}礼物G1后重新读取确定保存结果`,用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:['点击G1编辑入口',...steps],预期结果:[result]},入口证据:proof});
 if(r.条款==='正整数金币')return [0,-1,0.5,1,20].map(n=>make(`单价${n}保存结果`,[`输入单价${n}金币`,'点击保存按钮','关闭当前仍存在的编辑弹窗','刷新G1详情','点击G1编辑入口','查看G1单价字段'],`G1已保存单价为${n>0&&Number.isInteger(n)?n:10}金币`));
 if(r.条款==='整数，数值越大越靠前')return [-1,0,0.5].map(n=>make(`排序权重${n}保存结果`,[`输入排序权重${n}`,'点击保存按钮','关闭当前仍存在的编辑弹窗','刷新G1详情','点击G1编辑入口','查看G1排序权重字段'],`G1已保存排序权重为${Number.isInteger(n)?n:1}`));
 return [make('编辑礼物ID只读',['查看礼物ID字段的编辑能力'],'礼物ID1001只读')];
 });
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-gift-price-results.mjs`)}));
