import fs from 'node:fs/promises';
import {loadTestcaseLanguageRules,validateTestcaseRecords} from '../../scripts/validate-testcase-json.mjs';
import {readModuleDirectory} from '../../scripts/prototype-directory.mjs';

const task=process.argv[2]||'work/liveshow-full-261008-001';
const formal=await fs.readFile('liveshow-proto/MainBasis/统一需求文档.md','utf8');
const directory=readModuleDirectory(formal);
const rules=await loadTestcaseLanguageRules();
const ends=[['user','USER','用户App'],['guild','GUILD','公会App'],['admin','ADMIN','管理后台']];
const actionVerbs=Object.values(rules.actionVerbs).flat().sort((a,b)=>b.length-a.length);
const reports=[];
for(const [slug,prefix,end]of ends){
 const file=`${task}/${slug}-candidate-rough.json`;
 const original=JSON.parse(await fs.readFile(file,'utf8'));
 const moduleOrder=[...new Set(directory.页面.filter(x=>x.端名===end).map(x=>x.功能模块))];
 const eligible=[];let localRejected=0;
 for(const raw of original.测试用例){
  const item=structuredClone(raw);
  const role=item.功能结构.match(/（(.+?)视角）/u)?.[1]||'用户';
  if(!item.前置条件.length){
   item.前置条件=[item.功能结构.includes('登录')?`执行角色为${role}，当前账号未登录`:`执行角色为${role}，使用可访问当前页面的已登录账号`];
  }
  const moved=[];
  item.前置条件=item.前置条件.filter(condition=>{
   const text=String(condition).replace(/^\d+[.、]\s*/u,'').trim();
   const verb=actionVerbs.find(value=>text.startsWith(value));
   if(!verb)return true;
   if(!(item.操作步骤||[]).includes(text))moved.push(text);
   return false;
  });
  if(moved.length)item.操作步骤=[...moved,...item.操作步骤];
  const single=validateTestcaseRecords({测试用例:[{...item,序号:1,用例编号:'CASE-0001'}],需求待确认:[]},rules);
  if(single.问题.length){localRejected++;continue;}
  eligible.push(item);
 }
 const key=item=>JSON.stringify([item.功能模块,item.功能结构,item.验证用例子项,item.前置条件,item.操作步骤]);
 const groups=new Map();for(const item of eligible){const list=groups.get(key(item))||[];list.push(item);groups.set(key(item),list);}
 const kept=[],isolated=[];
 for(const group of groups.values()){
  const expected=new Set(group.map(item=>JSON.stringify(item.预期结果)));
  if(expected.size>1){isolated.push(...group);continue;}
  kept.push(group[0]);if(group.length>1)isolated.push(...group.slice(1));
 }
 kept.sort((a,b)=>moduleOrder.indexOf(a.功能模块)-moduleOrder.indexOf(b.功能模块)||a.功能结构.localeCompare(b.功能结构,'zh-CN')||a.用例编号.localeCompare(b.用例编号));
 const counters=new Map();kept.forEach((item,index)=>{const moduleIndex=moduleOrder.indexOf(item.功能模块)+1;const n=(counters.get(item.功能模块)||0)+1;counters.set(item.功能模块,n);item.序号=index+1;item.用例编号=`${prefix}-${String(moduleIndex).padStart(2,'0')}-${String(n).padStart(4,'0')}`;});
 const result={测试用例:kept,需求待确认:[]};
 const check=validateTestcaseRecords(result,rules);
 const out=`${task}/${slug}-candidate-filtered.json`;
 await fs.writeFile(out,JSON.stringify(result,null,2)+'\n',{flag:'wx'});
 const rejectFile=`${task}/${slug}-generation-isolation.json`;
 await fs.writeFile(rejectFile,JSON.stringify({说明:'未进入候选正式用例的自动场景；保留供覆盖清单列为生成待复核或未覆盖，不转成业务待确认。',初筛拒绝数:localRejected,重复或结果冲突数:isolated.length,记录:isolated.map(x=>({功能模块:x.功能模块,功能结构:x.功能结构,用例描述:x.用例描述,验证用例子项:x.验证用例子项,前置条件:x.前置条件,操作步骤:x.操作步骤,预期结果:x.预期结果,规则:(x.备注.find(n=>n.startsWith('规则：'))||'').slice(3),场景:(x.备注.find(n=>n.startsWith('场景：'))||'').slice(3)}))},null,2)+'\n',{flag:'wx'});
 reports.push({端:end,初始数:original.测试用例.length,本地门禁隔离:localRejected,重复冲突隔离:isolated.length,候选数:kept.length,最终校验问题:check.问题.length,文件:out});
}
await fs.writeFile(`${task}/candidate-filter-report.json`,JSON.stringify(reports,null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify(reports));
