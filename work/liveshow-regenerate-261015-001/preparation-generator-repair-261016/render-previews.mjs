import fs from 'node:fs/promises';
import {SpreadsheetFile} from '@oai/artifact-tool';
const b='work/liveshow-regenerate-261015-001',batch=JSON.parse(await fs.readFile(`${b}/batch.json`));
const targets=[['USER-03-0009'],['GUILD-03-0105'],['ADMIN-10-0066','ADMIN-10-0067','ADMIN-10-0069','ADMIN-10-0070']];
for(const[i,end]of ['user','guild','admin'].entries()){
 if(process.argv[2]&&process.argv[2]!==end)continue;
 const cases=JSON.parse(await fs.readFile(`${b}/${end}/final-testcases.json`)).测试用例;
 const wb=await SpreadsheetFile.importXlsx(await fs.readFile(batch.端任务[i].工作簿));
 for(const id of targets[i]){
  const row=cases.findIndex(c=>c.用例编号===id)+2;if(row<2)throw Error(id);
  const img=await wb.render({sheetName:'功能测试用例',range:`G${row}:K${row}`,scale:1,format:'png'});
  await fs.writeFile(`${b}/preparation-generator-repair-261016/${id}.png`,new Uint8Array(await img.arrayBuffer()));
 }
 console.log(end+' previewed');
}
