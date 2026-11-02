import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(page.endName!=='公会App'||r.页面[0]!=='guild-password.html')return [];
 const samples=r.规则标识==='BR-278A43FC6F4AC2'?[['旧密码错误','Wrong123!','New1234!']]:r.规则标识==='BR-FA0F14AE550EEA'?[['七位新密码','Old1234!','Ab1234!'],['二十一位新密码','Old1234!','Abc12345678901234567!'],['仅字母新密码','Old1234!','abcdefgh'],['仅数字新密码','Old1234!','12345678'],['仅符号新密码','Old1234!','!@#$%^&*']]:r.规则标识==='BR-4CFA0552295B51'?[['新旧密码相同','Old1234!','Old1234!']]:r.规则标识==='BR-708557C8F22125'?[['保存请求失败','Old1234!','New1234!']]:[];
 return samples.flatMap(([kind,old,value])=>[['当前密码',old],['新密码',value],['确认新密码',value]].map(([field,expected])=>({执行角色:'公会长C1',目标端:'公会App',页面:r.页面,入口:page.file,入口证据:currentPageEvidence(['guild-settings.html','guild-password.html']),验证子项:`公会${kind}后保留${field}`,场景:'验证公会密码修改失败后保留本次输入以供修正',用例类型:'异常用例',用例契约:{前置条件:['C1使用平台创建的正常公会长账号登录，当前管理启用公会G1，服务端现有密码为Old1234!；当前位于修改密码页，界面为中文，三个密码输入框为空，没有并发密码重置',kind==='保存请求失败'?'为本次已通过字段校验的保存请求准备确定的保存失败响应；原服务端密码不变':'密码修改服务正常，未准备网络故障；本次仅测试所列字段校验失败'],操作步骤:[`输入当前密码${old}`,`输入新密码${value}`,`输入确认新密码${value}`,'点击确认修改按钮',`查看${field}输入内容`],预期结果:[`${field}输入框仍为${expected}`]}})));
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-password-error-input-retention.mjs`)));
