import fs from 'node:fs/promises';import {fingerprint,reviewHash}from'../../scripts/requirement-traceability.mjs';
const family=import.meta.dirname;
for(const slug of ['user','guild','admin']){const p=family+'/'+slug,m=JSON.parse(await fs.readFile(p+'/generation-input-manifest.json')),c=JSON.parse(await fs.readFile(p+'/requirement-coverage.json'));
 for(const row of c.逐项)if(!row.说明)row.说明='当前MainBasis来源尚待逐条语义设计，保留生成缺口，不作为缺少业务决定；后续只补齐本条及直接依赖';
 c.语义复核={说明:'逐项保留有效覆盖、未覆盖和业务待确认；尚未完成设计的来源未作覆盖声明',内容SHA256:reviewHash(c)};
 await fs.writeFile(p+'/requirement-coverage.json',JSON.stringify(c,null,2)+'\n');
 for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(p+'/generation-input-manifest.json',JSON.stringify(m,null,2)+'\n');}
