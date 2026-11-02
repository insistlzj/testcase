import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const base='work/liveshow-regenerate-261015-001';
// Explicitly reviewed destinations of existing source designs; never infer a
// business rule or destination from a historical workbook or a fuzzy keyword.
const maps={user:{},guild:{},admin:{}};
function bind(end,page,ids){for(const id of ids.split(' ')) maps[end][`SC-${id}`]=page;}
bind('user','search-results.html','C6FD4680CC1352');
bind('user','host-home.html','4D09BB6B23C62E 0A89D9C320FB45 FCDF3A8541C653 3449F7337057D9');
bind('user','user-home.html','FB901571FEDB25 25E92B19AEC75A 03B3952F74CE82 7F15A837CF1A72 42D80BE34DA421 A751181E28C8BA 99748339225564 3FF16785DC05C5 E129D5F22749A8');
bind('user','host-ranking.html','2DDFDA2C2DA201');
bind('user','contribution-ranking.html','B3036CF548CE3A');
bind('user','welfare-center.html','EC6641053A20F5');
bind('user','invite-friends.html','FC8BCC44A0A474');
bind('user','auth-login-register.html','AFFC42236A5BE8 4062C7241E9728 AC6650B63931B3 4F988C7047CE01 8CF18CAB635F15 FEA7CD8ECBC7B4 7EFFD3318B71F4 69A39EE82B9228 E7657A7811316E');
bind('user','live-room.html','7E3B0FDFA78520 9DBD031FE0345E 3AE566121037B7 C1353A24CCA9DB');
bind('user','search.html','82215472C1E901');
bind('user','auth-phone-login.html','92A467707FBB2D 1982A7D7BBA850 46E622D6098F9C E40251A81430AA E20CB323DB51BB DC7278DD8E5CC9');
bind('user','auth-email-login.html','E89D249AA3EEEB');
bind('user','live-plaza.html','9BEB675C04A3E9 4B89487B574316 56C9419A1DE37F AE0205F62577D8');
bind('user','profile-edit.html','2BC53A7E363ABE 279C4D47BC6ABB');
bind('user','account-password-set.html','6727866E5B7E62 CF87D4C4EF9B9B');
bind('user','live-end-host.html','4099D9BB6BA758');
bind('user','message-center.html','E2F687051C242E EEBD6093F6D394 CFC0F07390506E B75697A2F8FEC8');
bind('user','profile.html','D11035DF808BA5');
bind('user','guild-management.html','35EAE9C241BB60');
bind('user','friend-list.html','B99DC7BEEF40E7 9A946396E451E7 F69D3387F96828');
bind('user','follower-list.html','2BF53F9939D737');
bind('user','settings.html','D54325E0E1AC8F');
bind('user','my-decoration.html','A60FD470742F9F');
bind('user','host-center-pending.html','B93118F2451FDD');
bind('user','host-center.html','AC029702F12DA3');
bind('user','blacklist-management.html','D1DB606626F15C 91F1112A26D7DC');
bind('user','customer-service.html','C963EC0F67E2F1');
bind('user','fan-group-chat.html','3FDBC2097EF467 EEA5ECA6EBCC27');
bind('user','direct-message.html','87C3B831384FFA');
bind('guild','guild-switch.html','6ED7ECD21AFA81 F6908015EF09B4 B024752C717F0F 142B66C0BCD991 BE0C6D3EC87BF6 25172E59BA8EB7 132D74C85D7610 97521C3D77BECE D56A329E2A9CD1');
bind('guild','guild-login.html','43027F98F3BF6F BE616390D4CC22');
bind('guild','guild-notification-detail.html','32FE6D889863E2');
bind('guild','guild-messages.html','884836C9FDF9DD');
// Message details have a dedicated page, whereas gift records use a modal.
maps.guild['SC-884836C9FDF9DD']='guild-message-detail.html';
bind('guild','guild-operation-account-detail.html','0A7888B1F9E56A');
bind('guild','guild-income-day-detail.html','FAB3D319AD25CE');
bind('guild','guild-password.html','B7B330D496F599 C6445DC589833C');
bind('guild','guild-live-gift-detail.html','4EF7C17FEDAE28 67E59418FF351B 2A5944C587AC6D');
bind('guild','guild-all-violations.html','93064EB4A9E592');
bind('admin','admin-live-management.html','272EB3B1E89321');
bind('admin','admin-host-detail.html','B6BFEEA0C746E5 566C4240FBC355 CF299EAA7A5A5A DC8472CE0BD32A EC911CAB3026D8 781886186DA71E 344B1138048BB3 32FB7A05D9EDCD');
bind('admin','admin-host-account-balance.html','579623533B8FDA');
bind('admin','admin-guild-account-balance.html','C16F46845FDDE8');
for(const end of ['user','guild','admin']){
 const index=JSON.parse(await fs.readFile(`${base}/${end}/mainbasis-page-index.json`));
 const contracts=JSON.parse(await fs.readFile(`${base}/${end}/independent-source-contracts.json`));
 for(const [id,page] of Object.entries(maps[end])){assert.ok(index.页面[page],page);assert.ok(contracts.场景契约.some(p=>p.场景标识===id&&!p.尚缺内容.length),id);}
 console.log(await refineContracts(end,p=>{
  const page=maps[end][p.场景标识];if(!page||p.页面?.[0]===page)return;
  const target=index.页面[page];p.页面=[page];p.入口=target.file;
  if(p.字段设计复核)p.字段设计复核.绑定SHA256=fingerprint({来源:p.来源,用例契约:p.用例契约,场景:p.场景,验证子项:p.验证子项});
  return `${p.说明}；按MODULE-01核对现有操作路径与单一预期，实际观察位置为${target.name}（${page}），目录模块为${target.module}。原规则证据、角色、输入、步骤和业务预期保持原样；只纠正归属，未宣称执行或跨端闭环。`;
 }));
}
for(const end of ['user','guild','admin']){const file=`${base}/${end}/generation-input-manifest.json`,m=JSON.parse(await fs.readFile(file)),tool=`${base}/review-navigation-observers.mjs`;if(!m.输入文件.some(x=>x.路径===tool))m.输入文件.push({路径:tool,角色:'执行工具',内容类型:'本轮观察页面归属复核工具',允许定义业务规则:false});for(const x of m.输入文件)x['SHA-256']=fingerprint(await fs.readFile(x.路径));await fs.writeFile(file,JSON.stringify(m,null,2)+'\n');}
