import fs from'node:fs/promises';import{publishSourceContracts}from'./source-contract-publisher.mjs';import{currentDesign}from'./reviewed-current-design.mjs';import{runGeneratorPreflight,assertGeneratorPreflightCurrent}from'../../scripts/generator-preflight.mjs';import{fingerprint}from'../../scripts/requirement-traceability.mjs';
const base='work/liveshow-regenerate-261015-001',preflight=await runGeneratorPreflight(process.cwd());
function author(r,page,extraction,index){
 const rows=[],login='平台管理员已登录并有退款及充值订单查询权限',open='进入退款订单并按已记录的实际退款单号查询';
 const add=(description,point,pre,steps,result)=>rows.push({description,point,pre:[login,...pre],steps,result});
 if(r.规则标识==='BR-8A24F57554F6A1'){
  add('验证两笔不同退款使用不同退款单号','退款交易身份唯一性',['存在针对两笔不同原充值订单的退款，已记录各自原充值订单号和实际退款单号'],['进入退款订单','查询并查看这两笔退款单号'],'两笔退款单号不同');
  for(const field of ['原充值订单号','渠道退款单号'])add(`验证退款记录${field}关联本次来源`,'退款与原单及渠道关联',[`目标退款与对照退款均存在，已分别记录两笔实际${field}和退款单号，两者${field}不同`],[open,`查看${field}`],`${field}为目标退款已记录的实际${field}`);
 }
 if(r.规则标识==='BR-B94A916E8B4AF2')add('验证退款关联原支付成功充值订单','退款原单身份',['目标退款关联一笔已支付成功充值，已记录该笔原充值订单实际单号；另有不同单号充值订单'],[open,'查看原充值订单号'],'原充值订单号为已记录的目标原单单号');
 if(r.规则标识==='BR-52FB455067DED6')add('验证后台手动退款归类为手动退款','退款触发来源分类',['目标记录由后台手动退款生成，已记录实际退款单号'],[open,'查看退款类型'],'退款类型为手动退款');
 if(r.规则标识==='BR-004BED7CBE277B')for(const source of ['拒付','Apple渠道退款','Google渠道退款'])add(`验证${source}生成记录归类被动退款`,'渠道与后台退款来源区分',[`目标原充值订单因${source}生成退款记录，已记录其实际退款单号`],[open,'查看退款类型'],'退款类型为被动退款');
 if(r.规则标识==='BR-543FAD00CA4A4E')add('验证退款金额采用原充值实付全额','实付金额与当前套餐价格隔离',['目标原充值订单实际支付10 USD，退款已生成；该套餐当前价格为20 USD，已记录退款单号'],[open,'查看退款金额'],'退款金额为10 USD');
 if(r.规则标识==='BR-D9480837FDC353')for(const status of ['退款中','已退款'])add(`验证${status}记录显示相应业务时间`,'提交与完成时间的状态口径',[`目标退款当前为${status}，已记录退款实际提交时间及${status==='已退款'?'不同于提交时间的实际完成时间':'当前退款单号'}`],[open,'查看记录时间'],`记录时间为已记录的实际${status==='已退款'?'完成':'提交'}时间`);
 if(r.规则标识==='BR-D10A01086F2106'){
  add('验证退款类型与状态按交集筛选','多条件退款集合',['已记录目标用户实际ID，该用户恰有三笔退款：手动且已退款的目标退款、手动且退款中、被动且已退款；已记录各笔实际退款单号'],['进入退款订单','输入目标用户实际ID','选择类型手动退款','选择状态已退款','点击查询','查看退款单号集合'],'退款单号集合仅包含已记录的目标退款单号');
  for(const key of ['退款单号','原充值订单号'])add(`验证${key}不匹配时不返回其他条件匹配记录`,'交集条件无匹配边界',[`已记录目标退款的实际退款单号、原充值订单号和用户实际ID；另已核对一条不匹配目标退款的${key}`],['进入退款订单','输入目标用户实际ID',`输入已记录的不匹配${key}`,'点击查询','查看目标退款是否出现在结果中'],'目标退款不出现在结果中');
 }
 if(r.规则标识==='BR-A91AA1F39CF248')for(const field of ['数据集合','表头字段','表头顺序'])add(`验证退款导出${field}对应当前列表`,'查询结果导出一致性',['当前查询恰好返回两条退款记录，已记录当前列表数据、表头名称及顺序'],['查看当前退款查询结果','点击导出','打开本次下载的导出文件',`查看导出${field}`],field==='数据集合'?'导出数据仅包含当前列表两条退款记录':field==='表头字段'?'导出表头字段与列表一致且不含操作列':'导出表头顺序与列表剔除操作列后顺序一致');
 const proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]).flatMap(x=>x.来源);
 return rows.map(row=>{const p=currentDesign(r,page,{...row,proof,priority:'P1',priorityReason:'退款来源、原单与实付金额的错误会影响资金核对',type:'功能需求',review:`按当前退款条款“${r.条款}”设计本端查询、字段关联及导出观察。渠道退款作为已存在且来源已记录的数据，不在本条模拟渠道调用或伪造后台扣回失败。手动、被动显示采用本页已明确筛选枚举，不新增第三种类型；实际单号和时间先记录后查询。数据金额为测试订单实付，不是套餐默认价。用户扣币、财务补偿和跨端消费不变仍保留独立待设计覆盖，不由查询页面的显示推定。`});if(row.description.includes('渠道退款单号关联')){p.尚缺内容=['当前MainBasis仅说明渠道退款单号用于关联和退款幂等，未明确本页展示字段或其他当前端可观察入口，继续核对承载方式，不生成本页显示类正式用例'];p.说明='业务关联规则保留，但当前输入不足以证明列表可查看渠道退款单号；保留生成复核，不以业务关联反推UI字段。';}return p;});
}
console.log(JSON.stringify(await publishSourceContracts(base+'/admin',author,base+'/author-resumed-refund-records.mjs')));
await assertGeneratorPreflightCurrent(process.cwd(),preflight);const p=base+'/admin/semantic-scenario-designs.json',s=JSON.parse(await fs.readFile(p));s.生成前检查={...preflight,适用设计:'本轮退款查询和字段、导出设计；不代替业务语义复核'};await fs.writeFile(p,JSON.stringify(s,null,2)+'\n');const mp=base+'/admin/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');
