import fs from'node:fs/promises';import assert from'node:assert/strict';import{fingerprint}from'../../scripts/requirement-traceability.mjs';
const b='work/liveshow-regenerate-261015-001',versions=(process.argv[2]||'').split(',');assert([1,3].includes(versions.length)&&versions.every(v=>/^\d{3}$/u.test(v)));
const batch=JSON.parse(await fs.readFile(b+'/batch.json')),record={schemaVersion:'1.0',状态:'阶段性成果已核对；继续生成，任务未完成',检查时间:new Date().toISOString(),端:[]};
for(const [i,e]of ['user','guild','admin'].entries()){
 const version=versions.length===1?versions[0]:versions[i];
 const d=b+'/'+e,source=await fs.readFile(d+'/final-testcases.json'),f=JSON.parse(source),dst=d+`/business-testcases-261015-${version}.json`,v=JSON.parse(await fs.readFile(d+'/delivery-verification.json')),file=batch.端任务[i].工作簿;
 assert(file.endsWith(`-${version}.xlsx`));assert.equal(v.状态,'通过');assert.equal(fingerprint(await fs.readFile(file)),v.工作簿SHA256);
 try{await fs.writeFile(dst,source,{flag:'wx'});}catch(err){if(err.code!=='EEXIST')throw err;assert.deepEqual(await fs.readFile(dst),source);}
 const mp=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));
 if(!m.输入文件.some(x=>x.路径===dst))m.输入文件.push({路径:dst,角色:'本次派生产物',内容类型:version+'版当前阶段性导出业务JSON快照，禁止定义业务规则',允许定义业务规则:false,'SHA-256':fingerprint(source)});
 await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');
 const coverage=JSON.parse(await fs.readFile(d+'/requirement-coverage.json')),states={};for(const r of coverage.逐项)states[r.状态]=(states[r.状态]||0)+1;
 record.端.push({端:e,工作簿:file,业务JSON:dst,用例数:f.测试用例.length,执行场景数:v.执行场景核对.执行场景数,需求待确认记录数:f.需求待确认.length,JSON_SHA256:fingerprint(source),工作簿SHA256:v.工作簿SHA256,JSON回读差异:v.JSON一致性差异数,公式错误:v.公式错误数,预览复核:version+'版五个工作表开头视口及用例尾部已查看；全量单元格回读一致，长文本需滚动查看',覆盖性质:'部分覆盖',全文状态汇总:states});
}
Object.assign(record,{总用例数:record.端.reduce((n,x)=>n+x.用例数,0),总执行场景数:record.端.reduce((n,x)=>n+x.执行场景数,0),局部隔离说明:'失败私信准备2条、任务领取观察字段1条、首次通知中文准备3条、公会有效性单因子1条、退款渠道单号观察位置1条、公告摘要独立来源1条及非零开播率分母2条仍需复核；其他未完成来源保留在现有全文、分支和状态投影记录，不冒充业务待确认',测试数据准备目录:[b+'/user/test-data',b+'/guild/test-data',b+'/admin/test-data'],测试数据性质:'包括虚构财务样例、图片和已本机解码的视频、任务及举报准备记录、统计数据设计；实际账号和执行结果须执行时填入副本，素材检查不代表业务已执行',剩余工作:'继续补齐现有全文覆盖、独立分支及状态投影中的生成缺口；未调用task-finish',任务结束门禁:{允许结束任务:false,原因:'阶段性成果不能替代正式交付，仍有生成缺口'}});
await fs.writeFile(b+'/current-export-delivery.json',JSON.stringify(record,null,2)+'\n');console.log(JSON.stringify({总用例数:record.总用例数,总执行场景数:record.总执行场景数}));
