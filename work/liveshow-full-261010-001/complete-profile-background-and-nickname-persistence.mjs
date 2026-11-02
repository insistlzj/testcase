import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(page.endName!=='用户App'||r.条款!=='- 头像和昵称修改后进入平台风控检测，通过后生效；检测不通过时保留原资料。其他资料直接保存。')return [];
 const proof=extraction.规则.filter(x=>x.页面[0]==='profile-edit.html'&&/背景图|保存|风控|生效/.test(x.字段+' '+x.条款)).flatMap(x=>x.来源);
 const base=['普通用户U1本人已正常登录，可编辑本人资料，无其他设备并发资料修改；服务正常，资料其他字段均有效'];
 return [
 {执行角色:'普通用户',目标端:'用户App',页面:['profile-edit.html'],入口:index.页面['profile-edit.html'].file,验证子项:'背景图直接保存后重新读取',场景:'验证仅更新本人背景图后已保存资料的图片内容',用例类型:'业务流程',入口证据:proof,用例契约:{前置条件:[...base,'原背景图为可辨识内容的图片背景甲.png，本次选择内容不同的有效图片背景乙.png，头像与昵称保持原值，保存服务返回成功'],操作步骤:['进入编辑资料页','点击修改背景图入口','选择图片背景乙.png','点击保存按钮','重新进入编辑资料页','查看当前背景图内容'],预期结果:['本人已保存背景图为背景乙.png的图片内容']}},
 {执行角色:'普通用户',目标端:'用户App',页面:['profile-edit.html'],入口:index.页面['profile-edit.html'].file,验证子项:'昵称风控通过更新已保存昵称',场景:'验证仅更新本人昵称且风控通过后重新读取保存资料',用例类型:'业务流程',入口证据:proof,用例契约:{前置条件:[...base,'原已保存昵称为用户甲，仅修改昵称为用户乙，头像保持原值，风控服务判定本次修改通过并成功保存'],操作步骤:['进入编辑资料页','输入昵称用户乙','点击保存按钮','重新进入编辑资料页','查看当前已保存昵称'],预期结果:['本人已保存昵称为用户乙']}}
 ];
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-profile-background-and-nickname-persistence.mjs`)}));
