import fs from 'node:fs/promises';
import {Workbook} from '@oai/artifact-tool';
const f='work/liveshow-full-261010-001',r=f+'/execution-readiness-261015';
const edits=JSON.parse(await fs.readFile(r+'/revision-plan.json'));
for(const slug of ['user','admin']){
 const source=JSON.parse(await fs.readFile(f+'/'+slug+'/final-testcases.json'));const entry=edits.三端.find(v=>v.端===slug);const ids=new Set(entry.修订.map(v=>v.用例编号));const sample=source.测试用例.filter(c=>ids.has(c.用例编号)).sort((a,b)=>a.前置条件.join('').length-b.前置条件.join('').length)[0];if(!sample)throw Error('missing sample');
 const w=Workbook.create(),s=w.worksheets.add('执行准备');const number=a=>a.map((v,i)=>`${i+1}. ${v}`).join('\n');
 s.getRange('A1:D2').values=[['验证点 '+sample.用例编号,'前置条件','操作步骤','预期结果'],[sample.验证用例子项,number(sample.前置条件),number(sample.操作步骤),sample.预期结果[0]]];
 s.getRange('A1:D2').format={font:{name:'Arial',size:10},verticalAlignment:'top',wrapText:true};[24,38,40,38].forEach((v,i)=>s.getRangeByIndexes(0,i,2,1).format.columnWidth=v);s.getRange('1:1').format.rowHeight=32;s.getRange('2:2').format.rowHeight=300;s.getRange('A1:D1').format.fill='#18364B';s.getRange('A1:D1').format.font={color:'#FFFFFF',bold:true};
 const blob=await w.render({sheetName:'执行准备',range:'A1:D2',scale:1,format:'png'});await fs.writeFile(r+'/'+slug+'-readiness-preview.png',new Uint8Array(await blob.arrayBuffer()));
}
