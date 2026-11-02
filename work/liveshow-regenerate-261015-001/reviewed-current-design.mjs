import{fingerprint}from'../../scripts/requirement-traceability.mjs';
import fs from'node:fs';
import{descriptionRepeatsVerificationPoint}from'../../scripts/validate-testcase-json.mjs';
import{selectPreparation,recordPreparationReview}from'../../scripts/execution-preparation.mjs';
export function currentDesign(rule,page,{description,point,pre,steps,result,data=[],role=rule.角色,priority,priorityReason,type,calculation=null,state,proof=[],review}){
 if(!priority||!priorityReason||!type||!review)throw Error('作者必须明确本条优先级、类型及语义复核判断');
 const id=`SC-${fingerprint([rule.规则标识,point,pre,steps,result]).slice(0,14).toUpperCase()}`;
 const contract={前置条件:pre,操作步骤:steps,预期结果:[result],备注:data.map(s=>'测试数据：'+s)};
 let labels;
 if(!description){
  // Existing authors may reuse only this task's exact, explicitly reviewed source design.
  const slug={'用户App':'user','公会App':'guild','管理后台':'admin'}[page.endName];
  labels=JSON.parse(fs.readFileSync(new URL(`./${slug}/semantic-scenario-designs.json`,import.meta.url))).语义设计.find(p=>p.场景标识===id);
  const binding=fingerprint({来源:rule.来源,用例契约:contract,场景:labels?.用例描述,验证子项:labels?.验证用例子项});
  if(labels?.字段设计复核?.状态!=='通过'||labels.字段设计复核.绑定SHA256!==binding)throw Error('须分别明确填写场景描述和验证维度；旧设计仅可在来源与契约均未变化时复用');
  description=labels.用例描述;point=labels.验证用例子项;
 }
 if(!description.startsWith('验证')||descriptionRepeatsVerificationPoint(description,point,`${page.name}（${role}视角）`))throw Error('场景描述和验证维度必须分别设计，不能添加页面名前缀后机械拼接');
 const p={场景标识:id,规则标识:[rule.规则标识],来源:rule.来源,页面:rule.页面,执行角色:role,目标端:page.endName,入口:page.file,入口证据:proof,验证子项:point,场景:description,用例类型:type,优先级:priority,优先级依据:priorityReason,计算:calculation,尚缺内容:[],说明:review,用例契约:contract,...(labels?{字段设计复核:labels.字段设计复核}:{}),...(state?{状态转换:state}:{})};
 selectPreparation(p,pre.map((条件,i)=>({条件,用途:i?'状态隔离':'入口权限',必要性:i?`${point}依赖本条已明确的对象状态：${条件}`:`本条由${role}通过${page.name}的实际入口执行`,关联步骤:[1]})),{删去条件的影响:review,优先级判断:priorityReason});
 recordPreparationReview(p,review);return p;
}
