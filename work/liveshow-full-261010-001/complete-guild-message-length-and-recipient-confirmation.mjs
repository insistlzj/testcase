import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
for(const n of [499,500])await fs.writeFile(`${family}/guild/test-fixtures/message-${n}.txt`,'A'.repeat(n));
function author(r,page,extraction,index){
 if(r.页面[0]!=='guild-message-compose.html')return [];
 const common=['执行角色为公会长A1本人，正常登录公会App，可管理启用公会G1','G1只有三名当前在会主播H1(1001，主播甲)、H2(1002，主播乙)、H3(1003，主播丙)；其他公会H4不属于G1；无并发退会、移除、改名或消息发送，发送服务可用'];
 const proof=extraction.规则.filter(x=>['guild-message-compose.html','guild-host-select.html','guild-messages.html','guild-message-detail.html'].includes(x.页面[0])&&/确认|字数|正文|发送记录|快照|所选主播|接收/.test(x.条款)).flatMap(x=>x.来源);
 const make=(point,pre,steps,result,observe='guild-message-compose.html')=>({执行角色:'发送运营消息的公会长A1本人',目标端:'公会App',页面:[observe],入口:index.页面[observe].file,验证子项:point,场景:`验证本公会消息${point}的业务结果`,用例类型:'逻辑校验',用例契约:{前置条件:[...common,...pre],操作步骤:steps,预期结果:[result]},入口证据:proof});
 const out=[];
 if(r.字段==='文字内容 / 字数'&&r.条款==='必填，最多 500 字符，显示当前字数/500')for(const n of [499,500]){
  const data=[`当前新建运营消息，已指定H2，未附图；本条正文使用实际文件work/liveshow-full-261010-001/guild/test-fixtures/message-${n}.txt，内容恰为${n}个ASCII字符A，粘贴不包含末尾换行，发送前本公会没有内容相同的记录`];
  const enter=['清空消息正文输入框',`输入消息正文：message-${n}.txt全部字符`];
  out.push(make(`运营消息${n}字符字数计数`,data,[...enter,'查看正文当前字数'],`正文当前字数为${n}/500`));
  out.push(make(`运营消息${n}字符可成功发送`,data,[...enter,'点击发送消息按钮','查看二次确认接收人为H2','点击确认发送按钮','查看消息列表本次发送记录'],`本公会消息列表新增1笔正文为${n}个字符A且接收人为H2的发送记录`,'guild-messages.html'));
 }
 if(r.字段==='已选主播 / 接收人数'){
  if(r.条款==='指定时回填所选主播')out.push(make('指定运营消息确认仅接收H2',['当前新建消息，正文为“本周排班通知”，无附图'],['点击指定主播入口','点击H2主播乙行','点击完成按钮','点击发送消息按钮','查看二次确认接收范围'],'二次确认接收范围仅包含主播乙H2'));
  if(r.条款==='全体时显示预计接收人数，发送前再次确认')out.push(make('全体运营消息预计本会三人',['当前新建消息，正文为“本周排班通知”，无附图'],['点击全体主播按钮','查看预计接收人数'],'预计接收人数为3人'),make('全体运营消息发送前确认三人',['当前新建消息，正文为“本周排班通知”，无附图'],['点击全体主播按钮','点击发送消息按钮','查看二次确认接收人数'],'二次确认接收人数为3人'));
 }
 return out;
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-message-length-and-recipient-confirmation.mjs`)}));
