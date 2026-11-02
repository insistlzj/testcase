import fs from 'node:fs/promises';
const base='work/liveshow-regenerate-261015-001',repair=base+'/business-label-repair-261016';
const read=async p=>JSON.parse(await fs.readFile(p,'utf8'));
const save=async(p,x)=>fs.writeFile(p,JSON.stringify(x,null,2)+'\n');
const defaults={U:'用户',H:'主播',O:'运营账号',G:'公会',R:'记录',N:'通知',I:'发放记录',T:'文本样本',D:'道具',M:'消息',C:'评论',L:'直播场次',S:'直播场次',A:'申请',P:'套餐',F:'粉丝团会话',B:'记录',V:'观察用户'};
for(let end of ['user','guild','admin']){
 let dir=base+'/'+end;await fs.mkdir(repair+'/'+end,{recursive:true});
 for(let f of ['independent-source-contracts.json','semantic-scenario-designs.json','requirement-coverage.json','generation-input-manifest.json','final-testcases.json','business-rule-catalog.json','test-scenario-library.json','delivery-verification.json'])await fs.copyFile(dir+'/'+f,repair+'/'+end+'/'+f,fs.constants.COPYFILE_EXCL);
 const s=await read(dir+'/independent-source-contracts.json'),draft=[];
 for(let p of s.场景契约.filter(p=>p.用例契约&&!p.尚缺内容?.length)){
  const text=Object.values(p.用例契约).flat().join('；'),page=p.页面[0],map={},old={...p.数据别名复核?.映射,...p.字母别名复核?.映射};
  const add=(code,type,why='本条已有对象类型与页面业务上下文')=>{if(!new RegExp(`(?<![A-Za-z0-9_./-])${code}(?![A-Za-z0-9_./-])`,'u').test(text))return;map[code]={类型:type,名称:type,原指代:old[code]?.指代?[old[code].指代]:[],依据:why};};
  for(let[code,x]of Object.entries(old))add(code,x.类型,'现有源设计已解释的对象；结合当前页面复核');
  for(let code of new Set(text.match(/(?<![A-Za-z0-9_./-])[A-Z]\d+(?![A-Za-z0-9_./-])/gu)||[])){
   if(code.length>4||/ID|UTC/.test(code)||new RegExp(`(?:ID|编号)(?:为|是)?\\s*${code}\\b`,'u').test(text))continue;
   if(!map[code]&&defaults[code[0]])add(code,defaults[code[0]]);
  }
  for(let[code,m]of Object.entries(map)){
   if(/^U/.test(code)&&/普通观众|观众U/.test(text))m.类型='观众';
   if(/^M/.test(code)&&/my-decoration|profile\.html/.test(page))m.类型='勋章';
   if(/^M/.test(code)&&page==='live-room-host.html')m.类型='房管';
   if(/^G/.test(code)&&/gift-gallery|gift-send-count/.test(page))m.类型='礼物';
   if(/^G/.test(code)&&/fan-group|group-manage/.test(page))m.类型='粉丝群';
   if(/^A/.test(code)&&end==='admin')m.类型='管理员';
   if(/^C/.test(code)&&page==='guild-login.html')m.类型='公会长账号';
   if(/^C/.test(code)&&page.includes('start-live-settings/category'))m.类型='直播分类';
   if(/^L/.test(code)&&page.includes('leave-review'))m.类型='退会申请';
   if(/^P/.test(code)&&/ticket/.test(page))m.类型='门票档位';
   if(/^P/.test(code)&&page==='admin-placement-config.html')m.类型='展位';
   if(/^P/.test(code)&&page.includes('message-compose'))m.类型='图片';
   if(/^F/.test(code)&&page==='my-decoration.html')m.类型='头像框';
   if(/^F/.test(code)&&page==='my-fan-clubs.html')m.类型='粉丝团';
   if(/^B/.test(code)&&page==='my-decoration.html')m.类型='聊天气泡';
   if(/^N/.test(code)&&page==='host-home.html')m.类型='开播记录';
   if(/^N/.test(code)&&/violation|report-handling/.test(page))m.类型=code==='N0'?'原中文名称':'新中文名称';
   if(/^T\d+$/.test(code)&&end==='admin')m.类型=/live-type/.test(page)?'直播类型':'违规类型';
   if(/^W/.test(code))m.类型='敏感词记录';
   if(/^R/.test(code)&&page==='admin-system-account-detail.html')m.类型='角色';
   if(/^R/.test(code)&&page==='admin-host-statistics.html')m.类型='举报工单';
  }
  const specials={};
  if(/search\.html|auth-login-register|guild-login/.test(page))Object.assign(specials,{A:'设备1',B:'设备2'});
  if(/user-home|blacklist-management/.test(page))Object.assign(specials,{A:'用户1',B:'用户2'});
  if(page.includes('audience-viewers'))Object.assign(specials,{A:'观众1',B:'观众2',G:'礼物'});
  if(page==='host-ranking.html')Object.assign(specials,{A:'主播1',B:'主播2'});
  if(page==='contribution-ranking.html')Object.assign(specials,{A:'用户1',B:'用户2'});
  if(page==='direct-message.html')Object.assign(specials,{A:'用户1',B:'私信对象',C:'另一聊天对象',D:'另一用户'});
  if(page==='fan-group-chat.html')specials.A='发送成员';
  if(page.includes('beauty.html'))Object.assign(specials,{A:'项目1',B:'项目2'});
  if(/host-gift-gallery|views\/live-room\/gift/.test(page))Object.assign(specials,{G:'礼物',P:'礼物单价',B:'原余额',R:page.includes('gallery')?'入口比例':'赠送数量规则',N:'目录总种类数'});
  if(page==='live-plaza.html')Object.assign(specials,{P:'门票价格',T:'原注销截止时间'});
  if(page==='auth-login-register.html')specials.T='原注销截止时间';
  if(/guild-host-summary|guild-live-gift-detail/.test(page))Object.assign(specials,{D:'统计日',G:'普通礼物',P:'成交单价'});
  if(page==='guild-operation-account-detail.html')specials.D='统计日';
  if(page==='guild-message-detail.html')specials.T='原发送时间';
  if(page==='guild-notifications.html')Object.assign(specials,{T1:'公告生成时间1',T2:'公告生成时间2',T3:'公告生成时间3'});
  if(page==='admin-host-statistics.html')Object.assign(specials,{D:'统计日',L:'跨日直播场次',R:'举报工单'});
  if(page==='admin-placement-config.html')specials.D='基准日期';
  if(page==='admin-level-config.html')specials.N='实际配置行数';
  if(/admin-account-violation|admin-report-handling|admin-violation-type/.test(page))Object.assign(specials,{T:'自定义违规类型',T0:'系统预置违规类型',R:'举报记录',N0:'原中文名称',N1:'新中文名称'});
  if(page==='admin-violation-types.html')Object.assign(specials,{A:'违规类型1',B:'违规类型2',C:'违规类型3'});
  if(/admin-push-detail|admin-push-management/.test(page))specials.P='推送记录';
  if(page==='admin-system-role-detail.html')specials.P='父菜单';
  if(page==='admin-gift-send-count-rule-detail.html')Object.assign(specials,{R:'赠送数量规则',G:'普通礼物'});
  if(page==='admin-gift-list.html')specials.G='普通礼物';
  if(page==='admin-report-detail.html')specials.R='举报工单';
  if(page==='profile.html')specials.R='任务奖励金币数';
  if(page==='welfare-center.html')specials.N='原任务中文名称';
  if(page==='host-center.html')Object.assign(specials,{A:'已记录头像',N:'已记录昵称'});
  if(/live-room-host\.html|profile-host/.test(page))specials.N='已记录昵称';
  if(page.includes('profile-host'))specials.L='已记录财富等级';
  if(page.includes('start-live-settings/category'))specials.E='启用直播分类集合';
  if(page.includes('start-live-settings/room-ticket'))specials.E='启用门票价格集合';
  if(page==='live-room-report.html')Object.assign(specials,{T:'违规类型',S:'举报说明'});
  for(let[code,name]of Object.entries(specials))add(code,name,'本条已有对象或变量定义；用中文语义名称代替字母，不新增取值');
  const groups={};for(let[c,m]of Object.entries(map))(groups[m.类型]??=[]).push(c);
  for(let[c,m]of Object.entries(map))m.名称=groups[m.类型].length>1?m.类型+(c.match(/\d+$/)?.[0]??groups[m.类型].indexOf(c)+1):m.类型;
  // Image letters can coexist with account letters; replace only typed phrases, never literal filenames or passwords.
  const phrases={};for(let type of ['图片','视频','素材','头像'])for(let [i,c]of [...'ABCDEF'].entries())if(text.includes(type+c))phrases[type+c]=type+(i+1);
  if(page==='start-live-settings.html')delete map.A;
  // T500 is the prepared 500-character text sample, not a new numeric boundary.
  if(map.T500)map.T500.名称='500字符文本样本';
  if(Object.keys(map).length||Object.keys(phrases).length)draft.push({场景标识:p.场景标识,页面:page,映射:map,词组:phrases});
 }
 await save(repair+'/'+end+'/draft.json',draft);console.log(end,draft.length);
}
for(let f of ['batch.json','current-export-delivery.json'])await fs.copyFile(base+'/'+f,repair+'/previous-'+f,fs.constants.COPYFILE_EXCL);
