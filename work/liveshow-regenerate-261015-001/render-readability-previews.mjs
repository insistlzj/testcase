import fs from 'node:fs/promises';
import {SpreadsheetFile} from '@oai/artifact-tool';
const base='work/liveshow-regenerate-261015-001',batch=JSON.parse(await fs.readFile(base+'/batch.json'));
const samples=[['USER-07-0030','USER-05-0114'],['GUILD-05-0127','GUILD-03-0075'],['ADMIN-09-0017','ADMIN-07-0231']];
for(const [i,end]of ['user','guild','admin'].entries()){
 if(process.argv[2]&&!process.argv[2].split(',').includes(end))continue;
 const dir=base+'/'+end,source=JSON.parse(await fs.readFile(dir+'/final-testcases.json'));
 const wb=await SpreadsheetFile.importXlsx(await fs.readFile(batch.端任务[i].工作簿));
 for(const id of samples[i]){
  const row=source.测试用例.findIndex(c=>c.用例编号===id)+2;if(row<2)throw Error('未找到'+id);
  const png=await wb.render({sheetName:'功能测试用例',range:`G${row}:K${row}`,scale:1,format:'png'});
  await fs.writeFile(dir+'/previews/readability-'+id+'.png',new Uint8Array(await png.arrayBuffer()));
 }
 console.log(end+' readability previews rendered');
}
