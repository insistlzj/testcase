import fs from 'node:fs/promises';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',dir=`${family}/admin/test-fixtures`;
await fs.writeFile(`${dir}/非图片输入.txt`,'TEST FIXTURE: this is plain text, not an image.\n');
await fs.writeFile(`${dir}/损坏图片.jpg`,Buffer.from([0xff,0xd8,0xff,0xe0,0,16,0x4a,0x46,0x49,0x46,0]));
function author(r,page){
 if(page.endName!=='管理后台'||!['BR-FA0EB0E1F19CA2','BR-BF2F7970EB9BAE'].includes(r.规则标识))return [];
 const tabs=['主播等级','财富等级','粉丝等级','粉丝团等级'];
 return tabs.flatMap(tab=>{
  const pre=[`A1本人正常登录并具有等级配置权限；${tab}当前已保存1、2、3级，门槛0、100、200，各级图片均为有效截图甲.jpg；其他Tab不修改，服务正常无并发配置变化`,'本轮有效JPG截图甲.jpg可正常解码；非图片输入.txt为明确文本文件，损坏图片.jpg为带JPG文件名但不可解码的截断文件；文件均位于本轮admin/test-fixtures目录'];
  const make=(point,steps,result)=>({执行角色:'具有等级配置权限的平台管理员A1本人',目标端:'管理后台',入口:page.file,入口证据:currentPageEvidence(r.页面),验证子项:point,场景:'验证等级图片选择取消或非法文件不替换有效原图',用例类型:'异常用例',用例契约:{前置条件:pre,操作步骤:[`进入${tab}Tab`,'点击2级更换图片按钮',...steps],预期结果:[result]}});
  if(r.规则标识==='BR-FA0EB0E1F19CA2')return [make(`${tab}取消图片选择保留明确原JPG`,['取消系统文件选择','查看2级图片预览'],'2级图片预览仍为截图甲.jpg')];
  return ['非图片输入.txt','损坏图片.jpg'].flatMap(file=>[make(`${tab}选择${file}提示重新选择`,[`选择${file}`,'查看图片选择反馈'],'图片选择反馈提示重新选择'),make(`${tab}选择${file}不覆盖原有效JPG`,[`选择${file}`,'查看2级图片预览'],'2级图片预览仍为截图甲.jpg')]);
 });
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-level-upload-failure-paths.mjs`)));
