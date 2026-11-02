import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='admin-gift-detail.html'||r.条款!=='四项均必填，按客户端语言展示')return [];
 const languages=['中文','英语','印尼语','马来语'],old=['礼物甲','GiftAlpha','HadiahAlpha','HadiahMsAlpha'],next=['礼物丙','GiftGamma','HadiahGamma','HadiahMsGamma'];
 const proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]&&/保存 ->|仅定制礼物必填/.test(x.条款)).flatMap(x=>x.来源);
 return ['普通','定制'].flatMap(kind=>languages.flatMap((lang,i)=>[false,true].map(valid=>({执行角色:'具有礼物维护权限的平台管理员A1本人',目标端:'管理后台',入口:page.file,验证子项:`${kind}礼物${lang}${valid?'新名称保存':'空名称保留原值'}`,场景:`验证A1编辑${kind}礼物G1时${lang}名称${valid?'单独更新':'必填为空'}的保存结果`,用例类型:'逻辑校验',用例契约:{前置条件:[`A1本人正常登录并有${kind}礼物维护权限；当前G1(ID1001)为${kind}礼物，四语名称依次礼物甲、GiftAlpha、HadiahAlpha、HadiahMsAlpha，单价10金币、排序1、上架，图标与特效资源完整有效`,`本条开始已打开G1详情，存在G2(ID1002)四语均为其他合法名称用于区分；定制礼物的生效时间2026年10月13日10:00、失效时间2026年10月14日10:00，仅在定制类型适用，测试时点2026年10月13日12:00；其他字段均保留原值，没有并发变更，保存查询服务正常`],操作步骤:['点击G1编辑入口',valid?`输入${lang}名称${next[i]}`:`清空${lang}名称输入框`,'点击保存按钮','刷新G1详情','点击G1编辑入口',`查看G1已保存${lang}名称`],预期结果:[`G1已保存${lang}名称${valid?'为':'仍为'}${valid?next[i]:old[i]}`]},入口证据:proof}))));
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-gift-language-values.mjs`)}));
