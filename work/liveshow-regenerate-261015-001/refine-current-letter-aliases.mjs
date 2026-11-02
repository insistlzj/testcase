import{refineContracts}from'./refine-source-contracts.mjs';
import{fingerprint}from'../../scripts/requirement-traceability.mjs';
const number=n=>['一','二','三','四','五','六'][n];
for(const slug of ['user','guild'])console.log(await refineContracts(slug,p=>{
 if(!p.用例契约||p.尚缺内容?.length)return;let changed=false;
 if(slug==='guild'&&p.页面[0]==='guild-login.html'){
  if(p.数据别名复核?.映射.C1?.类型==='账号'){
   for(const k of ['前置条件','操作步骤','预期结果','备注'])p.用例契约[k]=p.用例契约[k].map(s=>s.replaceAll('该账号','该公会长账号'));
   p.数据别名复核.映射.C1={类型:'公会长账号',指代:'该公会长账号'};changed=true;
  }
  p.用例契约.操作步骤=p.用例契约.操作步骤.map(s=>{
   if(/^输入(?:该|第).*(?:账号|主播)$/.test(s)){changed=true;return s+'的实际登录账号';}return s;
  });
  if(changed&&!p.用例契约.前置条件.some(s=>s.includes('实际登录账号已记录')))p.用例契约.前置条件.push('本条目标账号的实际登录账号已记录，数据别名仅用于识别账号对象，不作为登录输入值');
 }
 const page=p.页面[0],fields=['前置条件','操作步骤','预期结果','备注'];
 if(slug==='user'&&!p.字母别名复核&&['direct-message.html','my-decoration.html','profile.html','fan-group-chat.html'].includes(page)){
  const text=fields.flatMap(k=>p.用例契约[k]).join('；');
  const chars=[...new Set(text.match(/(?<!图片|照片)\b[A-F]\b/g)||[])];
  if(chars.length){
   const order=page==='my-decoration.html'?['A','B','C','D','E','F']:chars;
   const names=new Map(chars.map((c,i)=>[c,page==='direct-message.html'?({A:'已登录用户',B:'该私信对象',C:'另一聊天对象',D:'另一用户账号'}[c]):page==='my-decoration.html'?`第${number(order.indexOf(c))}个头像框`:page==='fan-group-chat.html'?'该发送成员':`第${number(i)}个用户账号`]));
   if([...names.values()].some(x=>!x))throw Error('有未确认的字母对象类型：'+p.场景);
   const seen=new Set();
   for(const field of fields)p.用例契约[field]=p.用例契约[field].map(s=>s.replace(/\bA至F\b/g,'A、B、C、D、E、F').replace(/(用户|账号|成员|头像框)?(?<!图片|照片)\b([A-F])\b/g,(all,noun,c)=>{if(!names.has(c))throw Error('展开范围必须逐项定义');const first=!seen.has(c);seen.add(c);return first?(noun||names.get(c))+`（数据别名：${c}）`:names.get(c);}));
   p.字母别名复核={映射:Object.fromEntries(names),依据:'私信双方、社交对象、消息发送成员和同类头像框均已在本条原契约明确；只解释对应对象，不作为真实昵称或ID'};changed=true;
  }
 }
 if(changed){if(p.字段设计复核)p.字段设计复核.绑定SHA256=fingerprint({来源:p.来源,用例契约:p.用例契约,场景:p.场景,验证子项:p.验证子项});return p.说明+'；核对单字母对象和登录输入：执行者、私信对象及其余账号明确区分；登录输入实际登录账号而非数据别名，保留原密码样本。';}
}));
