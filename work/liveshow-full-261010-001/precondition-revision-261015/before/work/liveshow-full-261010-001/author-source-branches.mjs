import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
import {splitAtomicResults,hasBalancedDelimiters} from '../../scripts/validate-testcase-json.mjs';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';

// Independent source contracts are saved and locked before any testcase renderer
// runs. Unsupported clauses remain in the same requirement coverage ledger.
const root=path.resolve(import.meta.dirname,'../..'),family='work/liveshow-full-261010-001';
await verifyMainBasis(root,'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(path.join(root,p),'utf8'));
const save=async(p,v)=>fs.writeFile(path.join(root,p),JSON.stringify(v,null,2)+'\n');
const verbs=/^(点击|选择|切换|输入|清空|取消|关闭|开启|确认|保存|退出|打开|进入|提交|发送|赠送|查看|恢复|返回|接受|拒绝|搜索|授权|删除|修改|上传|下载|刷新)(.+)$/u;
const unresolved=/待确认|相应|上述|根据实际|相关内容|等信息|等内容|对应页面|^其|^该|^刻|^当前$|无来源时/u;
const observable=/显示|展示|隐藏|更新|保存|关闭|返回|进入|打开|失效|有效|不允许|不可|不能|不得|提示|保留|不改变|不计入|保持|拒绝|累计|排序|只包含|仅包含|切换|清空|扣减|增加|解除|获得|失去|跳转|调用|标记/u;
function contractFromSource(scene,page,rules){
  const p=scene.参数||{},first=rules[0];
  let role=scene.角色,pre=[`执行角色为${role}，账号具备${page.name}的访问资格`],steps=[`进入${page.name}页面`],result=String(scene.结果),point='',type='功能需求';
  const field=p.field||p.字段||first?.字段||'',context=rules.map(r=>r.上下文).join('；');
  if(result.length>120||!hasBalancedDelimiters(result)||unresolved.test(result)||splitAtomicResults(result).length!==1)return null;
  if(scene.场景类型==='字段存在'){
    if(!field||/按钮|点击|编辑|输入|选择|金额|收益|累计|总|有效时长|人数|数量|余额/u.test(result)||!/^展示|^显示/u.test(result))return null;
    pre.push(`页面承载的业务对象已有记录，${result.replace(/^展示|^显示/u,'')}存在已保存内容`);
    steps.push(`查看${field}区域的${result.replace(/^展示|^显示/u,'')}`);
    point=`${result.replace(/^展示|^显示/u,'')}呈现`;
  }else if(scene.场景类型==='字段默认'){
    if(!field||!/^默认/u.test(result)||/计算|×|除以|按|排序|和|；|，/u.test(result))return null;
    pre.push('目标配置项尚未修改，使用新建对象或首次打开的表单');steps.push(`查看${field}当前取值`);point=`${field}初始取值`;
  }else if(scene.场景类型==='文本长度'){
    if(!field||!page.filterFields.some(f=>f.name.includes(field)||field.includes(f.name)))return null;
    const n=p.value;if(!Number.isInteger(n))return null;
    steps.push(n?`输入${field}文本“${'测'.repeat(n)}”`:`清空${field}输入框`);
    steps.push(`查看${field}输入框中的字符数量`);
    result=scene.结果==='有效'?`${field}可保留${n}个字符`:`${field}不能保留${n}个字符`;
    point=`${field}字符上限`;type=scene.结果==='有效'?'逻辑校验':'异常用例';
  }else if(scene.场景类型==='输入范围'){
    if(!field||!page.filterFields.some(f=>f.name.includes(field)||field.includes(f.name)))return null;
    const n=p.value;if(!Number.isFinite(n))return null;
    if(/位数字|个数字|位密码/u.test(`${p.单位} ${context}`)){
      if(!Number.isInteger(n)||n<0)return null;
      const value=Array.from({length:n},(_,i)=>(i+1)%10).join('');
      steps.push(`输入${field}“${value}”`, `查看${field}输入框校验状态`);
      result=scene.结果==='范围内'?`${field}允许${n}位数字`:`${field}不允许${n}位数字`;point=`${field}数字位数`;
    }else {steps.push(`输入${field}数值${n}`,`查看${field}输入框校验状态`);result=scene.结果==='范围内'?`${field}允许数值${n}`:`${field}不允许数值${n}`;point=`${field}数值上下限`;}
    type=scene.结果==='范围内'?'逻辑校验':'异常用例';
  }else if(scene.场景类型==='密码规则测试'){
    const value=p.输入值;if(typeof value!=='string')return null;
    pre=[`执行角色为${role}，使用平台创建且状态启用的测试账号，当前未登录`];
    if(p.通过)pre.push(`测试账号密码为“${value}”`);
    steps=[`输入${p.账号字段||'公会账号'}“${p.账号别名||'公会长测试账号'}”`,value?`输入密码“${value}”`:'清空密码输入框','点击登录按钮'];point=p.测试点;type=p.通过?'业务流程':'异常用例';
  }else if(scene.场景类型==='状态转换'){
    let trigger=String(p.trigger||'').replace(/^通知说明点击/u,'点击').replace(new RegExp(`^${role}(?=点击|选择|输入|提交|搜索)`,'u'),'');
    if(!verbs.test(trigger)||/成功|失败|后|或|任一|二次确认后|^点击用户$|^点击结果$/u.test(trigger)||!observable.test(result))return null;
    const [,,object]=trigger.match(verbs);
    const control=page.actionLabels.find(label=>label===object||label===object.replace(/按钮$/u,'')||label.endsWith(object));
    const interaction=rules.some(r=>r.章节==='交互'&&r.条款.includes(trigger));
    if(!control&&!interaction)return null;
    if(/封禁|解封|删除|修改|赠送|扣|退款|收益|状态|申请|审核|连麦|房管|拉黑|禁言|踢|关注|加入|退出公会|保存|提交|确认/u.test(`${trigger} ${result}`))return null;
    if(/^通知说明/u.test(String(p.trigger)))pre.push('当前正在显示通知说明弹窗');
    steps.push(/^(恢复|开启|接受|授权)/u.test(trigger)?`点击${trigger}入口`:trigger);point=`${object}入口去向`;type='业务流程';
  }else if(scene.场景类型==='条件展示'){
    const condition=String(p.条件||p.condition||'').trim();
    if(!condition||condition.length>50||unresolved.test(condition)||!observable.test(result)||/金额|收益|累计|金币|时长|排行|默认|×|操作|输入/u.test(result))return null;
    if(/^(普通房|门票房|密码房)$/u.test(condition))pre.push(`存在正在直播的${condition}场次`);
    else if(/^(已关注|未关注|已加入|未加入|直播中|已结束|已认证|未认证|主播|普通用户|运营账号)$/u.test(condition))pre.push(`当前业务对象或测试账号满足“${condition}”状态`);
    else return null;
    steps.push(`查看${field||page.name}中受“${condition}”影响的内容`);point=`${field||page.name}条件可见性`;
  }else return null;
  if(!point||point.length>30||!hasBalancedDelimiters(point)||splitAtomicResults(result).length!==1||!hasBalancedDelimiters(result))return null;
  return {执行角色:role,目标端:page.endName,入口:page.file,用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证${page.name}在${scene.场景类型}场景下的${point}`,用例类型:type};
}
for(const slug of ['user','guild','admin']){
 const task=`${family}/${slug}`,[units,coverage,extraction,index,prospects]=await Promise.all(['requirement-units.json','requirement-coverage.json','source-rule-extraction.json','mainbasis-page-index.json','source-scenario-discovery.json'].map(n=>read(`${task}/${n}`)));
 const rules=new Map(extraction.规则.map(r=>[r.规则标识,r])),unitByLine=new Map(units.filter(u=>!u.风险).map(u=>[u.行,u]));
 assert.ok(!coverage.逐项.some(r=>r.分支.some(b=>b.状态==='已设计')),'已生成的分支禁止反推基线');
 const scenePlans=[],byRule=new Map();
 for(const scene of prospects.场景){
   const related=scene.规则标识.map(id=>rules.get(id)).filter(Boolean),page=index.页面[scene.页面[0]],contract=contractFromSource(scene,page,related);
   const plan={场景标识:scene.场景标识,规则标识:scene.规则标识,源场景类型:scene.场景类型,来源:scene.证据,页面:scene.页面,...(contract||{}),尚缺内容:contract?[]:['前置条件','操作步骤','预期结果'],说明:contract?'直接来源支持的角色、入口及原子结果；独立契约先于用例渲染':'尚未完成可执行数据、动作与单一结果设计，继续生成复核；不是业务决定缺失'};
   scenePlans.push(plan);for(const id of scene.规则标识){if(!byRule.has(id))byRule.set(id,[]);byRule.get(id).push(plan);}
 }
 for(const row of coverage.逐项){
   if(row.状态!=='未覆盖')continue;
   const unit=units.find(u=>u.标识===row.来源标识),related=extraction.规则.filter(r=>r.来源.some(e=>Number(e.位置.split(':').at(-1))===unit.行));
   const branches=[],results=[];
   for(const r of related){
     const plans=byRule.get(r.规则标识)||[{场景标识:`SC-${fingerprint([r.规则标识,'source-only']).slice(0,14).toUpperCase()}`,尚缺内容:['前置条件','操作步骤','预期结果'],页面:r.页面}];
     const ids=[];
     for(const plan of plans){
       const id=`RB-${fingerprint([unit.标识,r.规则标识,plan.场景标识]).slice(0,16).toUpperCase()}`;ids.push(id);
       const fragment=unit.原文.includes(r.条款)?r.条款:r.来源.find(e=>unit.原文.includes(e.原文))?.原文;
       assert.ok(fragment,'来源片段未落在本条全文单元');
       branches.push({标识:id,来源片段:fragment,执行角色:plan.执行角色||r.角色,目标端:index.页面[r.页面[0]].endName,入口:index.页面[r.页面[0]].file,用例契约:plan.用例契约||{},尚缺内容:plan.尚缺内容,源场景标识:plan.场景标识,源规则标识:r.规则标识});
     }
     results.push({标识:`RR-${fingerprint([unit.标识,r.规则标识]).slice(0,16).toUpperCase()}`,来源片段:unit.原文.includes(r.条款)?r.条款:r.来源.find(e=>unit.原文.includes(e.原文)).原文,结果说明:r.条款,分支标识:ids});
   }
   if(!branches.length)continue;
   row.结果基线=results;row.分支基线=branches;row.分支=branches.map(b=>({标识:b.标识,来源片段:b.来源片段,状态:'未覆盖',说明:b.尚缺内容.length?'需继续完成数据、操作和结果语义设计':'独立契约已形成，尚未渲染及校验用例'}));
   row.分支基线复核={说明:'按本条当前MainBasis原文逐条款保存结果和测试分支；已列出不完整契约，不从候选用例回填；此复核不代表全部语义设计完成',内容SHA256:requirementBranchHash(unit,row)};
 }
 coverage.分支核销版本='1.0';sealCoverageBranches(units,coverage);
 await save(`${task}/requirement-coverage.json`,coverage);
 await save(`${task}/independent-source-contracts.json`,{schemaVersion:'1.0',来源指纹:coverage.来源指纹,设计顺序:'从当前需求独立拆分，未读取任何候选或历史用例',场景契约:scenePlans});
 const manifest=await read(`${task}/generation-input-manifest.json`);
 for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(path.join(root,e.路径)));
 for(const [p,role,type] of [[`${task}/independent-source-contracts.json`,'本次派生产物','独立来源契约'],[`${family}/author-source-branches.mjs`,'执行工具','本轮独立分支拆分工具']])manifest.输入文件.push({路径:p,'SHA-256':fingerprint(await fs.readFile(path.join(root,p))),角色:role,内容类型:type,允许定义业务规则:false});
 await save(`${task}/generation-input-manifest.json`,manifest);
 console.log(JSON.stringify({端:slug,锁定来源:coverage.逐项.filter(r=>r.分支基线锁定SHA256).length,可执行契约:scenePlans.filter(s=>!s.尚缺内容.length).length,待继续设计:scenePlans.filter(s=>s.尚缺内容.length).length}));
}
