import fs from'node:fs/promises';
import{refineContracts}from'./refine-source-contracts.mjs';
import{fingerprint}from'../../scripts/requirement-traceability.mjs';
const base='work/liveshow-regenerate-261015-001';
const nouns=['普通用户','用户账号','后台账号','公会长账号','公会长','运营账号','主播账号','当前账号','账号','用户','主播','公会','粉丝团会话','粉丝群','群会话','入会申请','退会申请','申请','送礼记录','送礼','失败尝试','发放记录','收益记录','金币流水','流水','评论','通知','消息','头像框','聊天气泡','勋章','礼物','道具','套餐','档位','角色','规则','记录','场次','验证码','文字','文本','图片','文件'];
const canonical={'普通用户':'用户账号','用户':'用户账号','当前账号':'账号','主播账号':'主播','公会长':'公会长账号','公会长账号':'公会长账号','送礼':'送礼记录','失败尝试':'送礼尝试','规则':'配置规则','场次':'直播场次','档位':'门票档位','文字':'文本样本','文本':'文本样本'};
const counters={'主播':'位','用户账号':'个','运营账号':'个','公会长账号':'个','账号':'个','后台账号':'个','公会':'个','粉丝团会话':'个','粉丝群':'个','群会话':'个','入会申请':'笔','退会申请':'笔','申请':'笔','送礼记录':'笔','送礼尝试':'笔','发放记录':'笔','收益记录':'笔','金币流水':'笔','流水':'笔','评论':'条','通知':'条','消息':'条','头像框':'个','聊天气泡':'个','勋章':'枚','礼物':'个','道具':'个','套餐':'个','门票档位':'个','角色':'个','配置规则':'条','记录':'条','直播场次':'场','验证码':'个','文本样本':'段','图片':'张','文件':'个'};
const num=n=>['零','一','二','三','四','五','六','七','八','九','十'][n]||String(n);
function kind(code,text,page){
 const escaped=code.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 // Explicit object nouns in the current contract take precedence over prefix conventions.
 const found=[...text.matchAll(new RegExp(`(${nouns.join('|')})${escaped}\\b`,'g'))].map(m=>canonical[m[1]]||m[1]);
 const specific=found.find(s=>!['记录','账号','用户账号'].includes(s));if(specific)return specific;if(found.length)return found[0];
 switch(code[0]){
  case'U':return'用户账号';case'H':return'主播';case'O':return'运营账号';case'G':return page.includes('gift-send-count')?'礼物':'公会';
  case'R':return'记录';case'N':return'通知';case'I':return'发放记录';case'T':return'文本样本';case'D':return'道具';
  case'M':return page.includes('my-decoration')?'勋章':page==='live-room-host.html'?'用户账号':'消息';
  case'C':return page==='guild-login.html'?'公会长账号':/auth|password|login/.test(page)?'验证码':'评论';
  case'L':return page.includes('leave-review')?'退会申请':page==='guild-profile.html'?'图片':'直播场次';
  case'S':return /operation.*gift|operation-account-detail/.test(page)?'送礼记录':'直播场次';
  case'E':return /live-gift/.test(page)?'送礼记录':page.includes('balance')?'金币流水':'收益记录';
  case'A':return /system-account/.test(page)?'后台账号':'申请';
  case'P':return page.includes('message-compose')?'图片':page.includes('ticket')?'门票档位':'套餐';
  case'F':return page.includes('my-decoration')?'头像框':page.includes('message-center')?'粉丝团会话':page.includes('gift-record')?'送礼尝试':null;
  case'B':return page.includes('my-decoration')?'聊天气泡':page.includes('settlement')?'记录':null;
 }return null;
}
for(const slug of process.argv.slice(2).length?process.argv.slice(2):['user','guild','admin']){
 const backup=`${base}/alias-before-v2/${slug}`;await fs.mkdir(backup,{recursive:true});
 for(const name of ['independent-source-contracts.json','requirement-coverage.json','semantic-scenario-designs.json'])try{await fs.copyFile(`${base}/${slug}/${name}`,`${backup}/${name}`,fs.constants.COPYFILE_EXCL);}catch(e){if(e.code!=='EEXIST')throw e;}
 let aliases=0;const result=await refineContracts(slug,p=>{
  if(!p.用例契约||p.尚缺内容?.length||p.数据别名复核)return;
  const c=p.用例契约;
  // Expand explicitly stated numeric ranges before naming their members; no objects are added beyond that range.
  const expand=s=>s.replace(/\b([A-Z])(\d+)至\1(\d+)\b/g,(all,prefix,a,b)=>Number(b)>=Number(a)&&Number(b)-Number(a)<10?Array.from({length:Number(b)-Number(a)+1},(_,i)=>prefix+(Number(a)+i)).join('、'):all);
  const fields=['前置条件','操作步骤','预期结果','备注'];const original=Object.fromEntries(fields.map(k=>[k,c[k]||[]]));const expanded=Object.fromEntries(fields.map(k=>[k,original[k].map(expand)]));
  const text=fields.flatMap(k=>expanded[k]).join('；');
  // Values explicitly labelled as actual IDs are data values, rather than aliases.
  const actual=new Set([...text.matchAll(/(?:ID|编号)(?:为|是)?\s*([A-Z]\d+)\b/g)].map(m=>m[1]));
  const codes=[...new Set(text.match(/\b[A-Z]\d+\b/g)||[])].filter(code=>!actual.has(code));if(!codes.length)return;
  const types=new Map(codes.map(code=>[code,kind(code,text,p.页面[0])])),unresolved=codes.filter(code=>!types.get(code));
  if(unresolved.length)throw Error(`${slug}/${p.页面[0]} ${p.场景标识} 无法确认别名类型：${unresolved.join(',')}`);
  const groups=new Map();for(const code of codes){const type=types.get(code);if(!groups.has(type))groups.set(type,[]);groups.get(type).push(code);}
  const map=new Map();for(const code of codes){const type=types.get(code),same=groups.get(type),i=same.indexOf(code);map.set(code,{类型:type,指代:same.length===1?`该${type}`:`第${num(i+1)}${counters[type]}${type}`});}
  const seen=new Set(),pattern=new RegExp(`(${nouns.join('|')})?\\b(${codes.sort((a,b)=>b.length-a.length).join('|')})\\b`,'g');
  for(const field of fields)c[field]=expanded[field].map(s=>s.replace(pattern,(match,prefix,code)=>{
   const entry=map.get(code);if(!entry)return match;
   const first=!seen.has(code);seen.add(code);
   // Preserve explicit qualifiers such as 普通用户 at first definition.
   return first?(prefix||entry.指代)+`（数据别名：${code}）`:entry.指代;
  }));
  // Keep explanation in the existing source design, not in a second business ledger.
  p.数据别名复核={映射:Object.fromEntries(map),依据:'对象类型来自本条已有前提、字段或实际页面业务对象；编号仅用于追踪，指代不新增业务名称、状态或准备环境',原契约SHA256:fingerprint(original)};
  if(p.字段设计复核)p.字段设计复核.绑定SHA256=fingerprint({来源:p.来源,用例契约:c,场景:p.场景,验证子项:p.验证子项});
  aliases+=codes.length;
  return p.说明+'；逐条解释当前数据别名：'+[...map].map(([code,x])=>`${code}为${x.类型}，后续用${x.指代}识别`).join('；')+'。仅替换对象指代，不改输入字段值、金额、时间、来源或预期业务状态。';
 });
 const mf=`${base}/${slug}/generation-input-manifest.json`,m=JSON.parse(await fs.readFile(mf)),script=base+'/explain-current-data-aliases.mjs';if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮数据别名解释和源设计修正',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mf,JSON.stringify(m,null,2)+'\n');
 console.log(JSON.stringify({...result,解释别名:aliases}));
}
