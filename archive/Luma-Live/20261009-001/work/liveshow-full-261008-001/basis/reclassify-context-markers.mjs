import fs from 'node:fs/promises';
import {fingerprint} from '../../../scripts/requirement-traceability.mjs';
const expected={user:'30060a6b4391c37eb73a28862fea02baeb80cee9ce4dc6218b561b9479df41bb',guild:'921a8e8b5fb5a284417ea9fc7118e3c484ad9efd5f94b3c89506d3023eafa96d',admin:'fbe8a6ec37b72e684d7f367e2f2ae3c7bf4d0c20b5994c4d1bf95709a7d89c88'};
for(const [key,name]of Object.entries({user:'01-用户主播App-项目需求清单.md',guild:'02-公会App-项目需求清单.md',admin:'03-管理后台-项目需求清单.md'})){
 const file=`liveshow-proto/context/${name}`,before=await fs.readFile(file,'utf8');
 if(fingerprint(before)!==expected[key])throw new Error(`拒绝修改非本轮同步版本：${file}`);
 let section='',business=0,gap=0;
 const after=before.split('\n').map(line=>{
  const heading=line.match(/^#### (.+)$/u);if(heading)section=heading[1];
  if(!line.startsWith('[来源待确认] '))return line;
  if(section==='待确认'){business++;return line.replace('[来源待确认] ','[业务待确认] ');}
  if(section==='原型待补齐'){gap++;return line.replace('[来源待确认] ','[原型实现缺口] ');}
  return line;
 }).join('\n');
 await fs.writeFile(file,after);
 console.log(JSON.stringify({文件:file,业务待确认:business,原型实现缺口:gap,SHA256: fingerprint(after)}));
}
