import fs from 'node:fs/promises';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
await verifyMainBasis(process.cwd(),'liveshow-proto');
for(const end of ['user','guild','admin']){
 const task=`work/liveshow-full-260920-001/${end}`;
 const file=`${task}/global-evidence-scan-result.json`;
 const scan=JSON.parse(await fs.readFile(file,'utf8'));
 scan.规则基线更新记录||=[];
 scan.规则基线更新记录.push({时间:new Date().toISOString(),原因:'RCL-0065通用四表导出；业务来源、设计和覆盖状态不变',修改前:structuredClone(scan.规则基线)});
 for(const item of scan.规则基线)item['SHA-256']=fingerprint(await fs.readFile(item.路径));
 scan.规则变更影响={最早受影响层:'Excel展示投影及交付校验',说明:'RCL-0065；候选从当前覆盖逐分支派生，不改变正式设计或覆盖结论。'};
 await fs.writeFile(file,JSON.stringify(scan,null,2)+'\n');
 const mf=`${task}/generation-input-manifest.json`,manifest=JSON.parse(await fs.readFile(mf,'utf8'));
 manifest.输入文件.find(item=>item.路径===file)['SHA-256']=fingerprint(await fs.readFile(file));
 await fs.writeFile(mf,JSON.stringify(manifest,null,2)+'\n');
}
