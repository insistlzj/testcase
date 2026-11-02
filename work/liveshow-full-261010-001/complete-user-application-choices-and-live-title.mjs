import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 const name=r.页面[0],out=[];if(!['guild-application-form.html','start-live-settings.html'].includes(name))return out;
 const host=name==='start-live-settings.html',base=host?['主播H1已通过认证，归属启用公会G1，账号正常且平台及公会直播权限开启；当前未开播，位于本场开播设置','H1已创建粉丝团T1；原直播主题原主题，普通房、分类唱歌均可用，相机和麦克风已授权，无并发配置更新']:['普通用户U1(ID1001)正常登录，尚无主播身份、公会关系或处理中申请；已从公会选择页选择启用公会G1(ID3001，名称公会甲)，进入本次申请表','其他必填项均已准备合法姓名申请人甲、有效+62印尼测试手机号、本人图片本人甲.png；KTP证件正反面为ktp正甲.png、ktp反甲.png，SIM证件正反面为sim正甲.png、sim反甲.png；材料仅作合法测试数据，不定义手机号长度、文件尺寸或证件审核通过标准'];
 const add=(point,pre,steps,result)=>out.push({执行角色:host?'主播':'普通用户',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证${host?'主播开播设置':'用户填写入会申请'}时${point}的结果`,用例类型:'逻辑校验',用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]}});
 if(!host){
  if(r.条款==='来源于公会选择页，展示所选公会名称')add('入会表申请公会采用选择结果',[],['查看申请公会名称'],'申请公会名称为公会甲');
  if(r.条款==='必选，使用单选框选择 KTP（印尼居民身份证）或 SIM（印尼驾驶证），默认选择 KTP'){
   add('入会选择SIM取消KTP选中',[],['选择SIM证件类型','查看证件类型选中状态'],'仅SIM证件类型被选中');
   add('入会重新选择KTP取消SIM选中',[],['选择SIM证件类型','选择KTP证件类型','查看证件类型选中状态'],'仅KTP证件类型被选中');
  }
  if(r.条款==='正面、反面均必填，仅上传与所选证件类型对应的图片')for(const type of ['KTP','SIM'])add(`入会${type}正反图片完成可提交`,[],[`选择${type}证件类型`,'输入姓名申请人甲','输入有效+62印尼测试手机号','选择本人照片本人甲.png',`选择${type}证件正面图片${type==='KTP'?'ktp':'sim'}正甲.png`,`选择${type}证件反面图片${type==='KTP'?'ktp':'sim'}反甲.png`,'查看提交申请按钮'],'提交申请按钮可用');
 }else{
  if(r.条款==='最多 40 个字符'){
   const title='甲'.repeat(40);if([...title].length!==40)throw Error('主题边界数据错误');
   add('直播主题四十字符可以保存',[],['点击修改主题入口',`输入直播主题${title}`,'点击主题保存按钮','点击修改主题入口','查看当前主题输入内容'],`直播主题为${title}`);
   add('直播主题不保存超过四十字符',[],['点击修改主题入口',`输入直播主题${'甲'.repeat(41)}`,'点击主题保存按钮','点击修改主题入口','查看已保存直播主题字符数'],'已保存直播主题字符数不超过40');
  }
  if(r.条款==='仅密码房展示')for(const [type,show] of [['普通房',false],['门票房',false],['密码房',true]])add(`${type}粉丝团限制开关展示`,[`平台已开启普通、门票和密码房，已启用有效门票档位100金币`],['点击房型入口',`选择${type}`,'查看仅粉丝团成员可进入直播间开关'],show?'显示仅粉丝团成员可进入直播间开关':'不显示仅粉丝团成员可进入直播间开关');
 }
 return out;
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-application-choices-and-live-title.mjs`)}));
