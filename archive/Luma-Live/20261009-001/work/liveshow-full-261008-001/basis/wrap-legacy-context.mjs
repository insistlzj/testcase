import fs from 'node:fs/promises';
import {fingerprint} from '../../../scripts/requirement-traceability.mjs';
const expected={
 '01-用户主播App-项目需求清单.md':'30060a6b4391c37eb73a28862fea02baeb80cee9ce4dc6218b561b9479df41bb',
 '02-公会App-项目需求清单.md':'ac165f6028adf648cc1e0ef2ac11bd98df90408b325a2f7f6f37ccd11759fa52',
 '03-管理后台-项目需求清单.md':'fbe8a6ec37b72e684d7f367e2f2ae3c7bf4d0c20b5994c4d1bf95709a7d89c88'};
for(const [name,sha]of Object.entries(expected)){
 const file=`liveshow-proto/context/${name}`,before=await fs.readFile(file,'utf8');
 if(fingerprint(before)!==sha)throw new Error(`拒绝包装非本轮 context：${file}`);
 const marker='## 当前原型结构化批注（待逐项与系统概要核对）',at=before.indexOf(marker);
 if(at<0)throw new Error(`缺少当前批注区：${file}`);
 const legacy=before.slice(0,at).trimEnd(),active=before.slice(at).trimStart();
 const title=name.startsWith('01-')?'用户/主播 App 项目需求清单':name.startsWith('02-')?'公会 App 项目需求清单':'管理后台项目需求清单';
 const after=`# ${title}\n\n> 本轮重建中：当前验收依据以系统概要和下方当前原型批注为准。展开末尾“同步前派生内容”仅用于逐项追溯，不定义本轮业务预期。\n\n${active}\n\n<details>\n<summary>同步前派生内容（仅追溯，不作当前需求）</summary>\n\n${legacy}\n\n</details>\n`;
 await fs.writeFile(file,after);
 console.log(JSON.stringify({文件:file,修改前SHA256:sha,修改后SHA256:fingerprint(after),活动区批注:active.split('\n').length,追溯快照行:legacy.split('\n').length}));
}
