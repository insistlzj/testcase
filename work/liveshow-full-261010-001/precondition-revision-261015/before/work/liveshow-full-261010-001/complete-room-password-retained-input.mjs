import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(page.endName!=='用户App'||r.规则标识!=='BR-372509642E553F')return [];
 return ['', '123','1234567890123','12a4'].map(value=>({执行角色:'主播H1本人',目标端:'用户App',页面:r.页面,入口:page.file,入口证据:currentPageEvidence(['start-live-settings.html']),验证子项:`密码房非法${value||'空值'}确认后保留输入`,场景:'验证密码房格式校验失败时仍保留本次编辑内容',用例类型:'异常用例',用例契约:{前置条件:['H1账号正常、公会G1有效、主播认证通过，平台及公会直播权限均开启；当前尚未直播，平台密码房开启，界面为中文，房型保存服务正常，无并发修改','当前开播设置已有合法主题和分类，房型抽屉尚未打开，H1已创建有效粉丝团F1'],操作步骤:['点击房型设置入口','选择密码房','清空房间密码输入框',...(value?[`输入房间密码${value}`]:[]),'点击房型确认按钮','查看当前房间密码输入框'],预期结果:[value?`房间密码输入框仍为${value}`:'房间密码输入框仍为空']}}));
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-room-password-retained-input.mjs`)));
