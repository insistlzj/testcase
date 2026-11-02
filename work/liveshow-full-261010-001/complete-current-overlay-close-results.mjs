import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 const specs={
  'BR-8E7E3EBBEED6D8':{pre:['主播H1本人正常登录，主播身份和公会及直播权限有效，当前未开播；在本人开播设置页，当前分类为聊天','平台当前启用聊天及音乐分类，音乐分类有可选入口；当前已打开直播分类选择视图，无并发分类配置变化'],steps:['点击音乐分类选项','查看当前分类选择视图'],point:'选择有效音乐分类关闭选择视图',result:'分类选择视图已关闭'},
  'BR-388DE47B9C4D84':{pre:['主播H1本人正常登录，主播身份及公会和直播权限有效，当前未开播；在本人开播设置页打开普通房配置视图','本条只确认普通房配置，不点击开始直播，不创建任何新场次'],steps:['选择普通房','点击房型确认按钮','查看当前房型配置视图'],point:'确认普通房配置关闭房型视图',result:'房型配置视图已关闭'},
  'BR-CD55F372FF2189':{pre:['主播H1本人正常登录，主播身份及公会和直播权限有效，当前未开播；在本人开播设置页打开美颜配置视图','当前美颜参数已有合法配置；本条只完成配置，不开始直播，不预设实际推流画面结果'],steps:['点击美颜配置完成按钮','查看当前美颜配置视图'],point:'完成美颜配置关闭编辑视图',result:'美颜配置视图已关闭'},
  'BR-436264560C3E69':{pre:['主播H1本人正常登录，当前正在本人密码房场次S1直播，当前有效密码1234；已打开本场房间密码编辑视图','房间密码保存服务正常；本条输入合法且不同的新密码5678，无并发密码修改、结束、权限变化或处置'],steps:['输入房间密码5678','点击房间密码保存按钮','查看房间密码编辑视图'],point:'成功保存本场新密码关闭编辑视图',result:'房间密码编辑视图已关闭'}
 };
 const s=specs[r.规则标识];if(!s)return [];
 return [{执行角色:'主播H1本人',目标端:'用户App',入口:page.file,页面:r.页面,验证子项:s.point,场景:'验证当前有效配置完成后的编辑视图关闭',用例类型:'功能需求',用例契约:{前置条件:s.pre,操作步骤:s.steps,预期结果:[s.result]}}];
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-current-overlay-close-results.mjs`)}));
