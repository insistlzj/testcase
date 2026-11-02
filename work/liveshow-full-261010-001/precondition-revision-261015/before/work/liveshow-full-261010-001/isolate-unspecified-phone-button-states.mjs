import fs from 'node:fs/promises';
const task='work/liveshow-full-261010-001/user',read=async n=>JSON.parse(await fs.readFile(`${task}/${n}`)),save=async(n,v)=>fs.writeFile(`${task}/${n}`,JSON.stringify(v,null,2)+'\n');
const contracts=await read('independent-source-contracts.json'),coverage=await read('requirement-coverage.json'),history=await read('source-only-branch-completion.json'),audit=[];
// Format constraints do not define whether invalid input disables a control,
// produces a prompt, or is limited at entry. Keep these designs for review.
const original=new Map(history.复核.filter(x=>x.源规则==='BR-DB296F084F086D'&&x.原始发现).map(x=>[x.原分支场景,x.原始发现]));
for(const p of contracts.场景契约){
 const invalid=p.用例契约?.预期结果.some(x=>x==='继续按钮不可用'||x==='获取验证码按钮不可用')&&/^(手机号密码|手机号(7|16)位)/.test(p.验证子项||'');
 if(!invalid&&!original.has(p.场景标识))continue;
 audit.push({场景标识:p.场景标识,原用例契约:p.用例契约,原因:'当前条款明确输入格式，但未明确非法输入时按钮禁用；继续复核可观察的格式拒绝路径，不生成确定的禁用预期'});
 p.尚缺内容=['非法格式的可观察校验路径'];p.说明=audit.at(-1).原因;
 if(original.has(p.场景标识)){p.源场景类型=original.get(p.场景标识).源场景类型;delete p.用例契约;delete p.验证子项;}
 for(const row of coverage.逐项)for(const b of row.分支基线||[])if(b.源场景标识===p.场景标识){b.尚缺内容=p.尚缺内容;delete b.用例契约;}
}
await save('independent-source-contracts.json',contracts);await save('requirement-coverage.json',coverage);await save('phone-button-state-isolation.json',{隔离:audit,说明:'输入格式仍是已知需求，拒绝动作与观察设计未完成，不作为业务待确认结论'});console.log(JSON.stringify({局部隔离:audit.length}));
