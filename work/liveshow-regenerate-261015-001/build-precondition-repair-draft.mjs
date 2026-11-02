import fs from'node:fs/promises';import{createHash}from'node:crypto';import assert from'node:assert/strict';
const b='work/liveshow-regenerate-261015-001',r=b+'/precondition-repair-261016',hash=s=>createHash('sha256').update(s).digest('hex');
for(const end of['user','guild','admin']){
 const read=async n=>JSON.parse(await fs.readFile(r+'/'+end+'/'+n));
 const f=await read('final-testcases.json'),contracts=await read('independent-source-contracts.json'),edits=await read('edits.json'),overrides=await read('case-edits.json').catch(e=>{if(e.code==='ENOENT')return{};throw e;});
 const library=JSON.parse(await fs.readFile(b+'/'+end+'/test-scenario-library.json')),caseByRule=new Map(f.测试用例.map(c=>[c.备注.find(n=>n.startsWith('规则：')).slice(3),c]));
 const byId=new Map(contracts.场景契约.map(p=>[p.场景标识,p])),items=[];
 for(const sc of library.场景){const c=caseByRule.get(sc.正式规则标识);assert(c);const p=byId.get(sc.场景标识);assert(p);const primary=c.备注.find(n=>n.startsWith('场景：')).slice(3),override=overrides[primary],old=p.用例契约.前置条件,methods=[],changes=[];
 let pre=old.flatMap(s=>{const edit=edits[hash(s)];if(!edit)return[s];assert.equal(edit.原条件,s);if(edit.准备方法)methods.push(edit.准备方法);changes.push(edit);return edit.精简条件;});
 if(override){pre=override.前置条件;methods.push(...(override.准备方法||[]));}
 if(old.some(x=>x.includes('中文'))&&!pre.some(x=>x.includes('中文')))pre=[pre[0]+'，当前语言为中文',...pre.slice(1)];
 pre=[...new Set(pre)];
 const changed=JSON.stringify(pre)!==JSON.stringify(old);
 items.push({场景标识:p.场景标识,主场景标识:primary,用例编号:c.用例编号,用例描述:c.用例描述,原契约SHA256:hash(JSON.stringify(p.用例契约)),前置条件:pre,原前置条件:old,操作步骤:p.用例契约.操作步骤,预期结果:p.用例契约.预期结果,准备方法:[...new Set(methods)],修改:changed,逐项变更:changes,...override?{必要性判断:override.必要性判断,...override.测试数据?{测试数据:override.测试数据}:{}}:{}});
 }
 assert.equal(new Set(items.map(x=>x.用例编号)).size,f.测试用例.length);
 await fs.writeFile(r+'/'+end+'/draft.json',JSON.stringify(items,null,2)+'\n');
 const uniq=[...new Map(items.map(x=>[x.用例编号,x])).values()];
 console.log({end,scenes:items.length,cases:uniq.length,changed:uniq.filter(x=>x.修改).length,over200:uniq.filter(x=>x.前置条件.join('').length>200).length,max:Math.max(...uniq.map(x=>x.前置条件.join('').length))});
}
