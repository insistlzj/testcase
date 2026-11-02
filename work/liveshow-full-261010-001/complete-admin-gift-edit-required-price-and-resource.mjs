import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const key=r.页面[0];if(!['admin-gift-list.html','admin-custom-gift.html','admin-gift-detail.html'].includes(key)||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const proof=extraction.规则.filter(x=>['admin-gift-list.html','admin-custom-gift.html','admin-gift-detail.html'].includes(x.页面[0])&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源),kinds=key==='admin-gift-detail.html'?['普通','定制']:[key==='admin-custom-gift.html'?'定制':'普通'];
 return kinds.flatMap(kind=>{
 const id=kind==='普通'?'5001':'6001',label=kind==='普通'?'G1':'J1',names={中文:kind+'鲜花甲',英语:kind==='普通'?'OrdinaryFlowerAlpha':'CustomFlowerAlpha',印尼语:kind==='普通'?'BiasaBungaAlpha':'KustomBungaAlpha',马来语:kind==='普通'?'BiasaHadiahAlpha':'KhasHadiahAlpha'};
 const base=[`具有礼物道具管理权限的平台管理员A1本人已登录；${kind}礼物${label}(ID${id})已创建，价格10金币，排序0，上架；四语名称为中文${names.中文}、英语${names.英语}、印尼语${names.印尼语}、马来语${names.马来语}；当前图标为有效素材截图甲.jpg，其他资源及配置均有效；无并发礼物修改`,
 '本轮截图甲.jpg与截图乙.jpg为内容可区分的有效JPG素材；业务时钟为2026年10月13日18:00:00；定制礼物J1的生效时间为10月12日10:00:00、失效时间为10月20日10:00:00，测试过程中不修改时间；普通礼物没有定制时间必填条件'];
 const open=[`进入${kind}礼物列表`,'点击重置按钮',`输入礼物ID${id}`,'点击查询按钮',`点击${label}(ID${id})编辑入口进入礼物详情`,'点击详情编辑入口'];
 const reopen=['点击编辑弹窗取消按钮','点击详情编辑入口'];
 const make=(point,steps,result)=>({执行角色:'有礼物道具管理权限的平台管理员A1本人',目标端:'管理后台',页面:['admin-gift-detail.html'],入口:index.页面['admin-gift-detail.html'].file,验证子项:point,场景:'验证已创建礼物的编辑校验、资源补充及确定保存结果',用例类型:'逻辑校验',入口证据:proof,用例契约:{前置条件:base,操作步骤:steps,预期结果:[result]}});
 if(r.字段==='四语名称'&&['中文、英语、印尼语、马来语均必填','四项均必填，按客户端语言展示','四语必填'].includes(r.条款))return [...Object.entries(names).map(([lang,value])=>make(`${kind}礼物${lang}空值不覆盖原名称`,[...open,`清空${lang}名称输入框`,'点击保存按钮',...reopen,`查看${lang}名称输入框`],`${lang}名称仍为${value}`)),...Object.entries(names).map(([lang,value])=>{const next=lang==='中文'?kind+'鲜花乙':value.replace('Alpha','Beta');return make(`${kind}礼物${lang}非空名称独立保存`,[...open,`清空${lang}名称输入框`,`输入${lang}名称${next}`,'点击保存按钮','点击详情编辑入口',`查看${lang}名称输入框`],`${lang}名称为${next}`);})];
 if(r.字段==='单价'&&r.条款.startsWith('正整数金币'))return [-1,0,0.5,'空',1,11].map(n=>make(`${kind}礼物单价${n}编辑保存结果`,[...open,'清空礼物单价输入框',...(n==='空'?[]:[`输入礼物单价${n}`]),'点击保存按钮',...(typeof n==='number'&&Number.isInteger(n)&&n>0?['点击详情编辑入口']:reopen),'查看礼物单价输入框'],`礼物单价为${typeof n==='number'&&Number.isInteger(n)&&n>0?n:10}金币`));
 if(r.字段==='礼物 ID'&&r.条款==='新建时唯一，编辑时只读')return [make(`${kind}礼物已创建ID只读`,[...open,'查看礼物ID字段的可编辑状态'],'礼物ID字段只读')];
 if(r.字段==='图标 / 特效'&&r.条款==='图标必填')return [make(`${kind}礼物删除图标未补充不能保存`,[...open,'点击删除礼物图标按钮','点击保存按钮',...reopen,'查看礼物图标预览'],'礼物图标预览仍为截图甲.jpg')];
 if(r.条款==='删除素材后保存前须重新上传必填资源')return [make(`${kind}礼物补充新图标后保存新资源`,[...open,'点击删除礼物图标按钮','选择礼物图标文件截图乙.jpg','点击保存按钮','点击详情编辑入口','查看礼物图标预览'],'礼物图标预览为截图乙.jpg')];
 return [];
 });
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-gift-edit-required-price-and-resource.mjs`)}));
