import{fingerprint}from'../../scripts/requirement-traceability.mjs';
import{selectPreparation,recordPreparationReview}from'../../scripts/execution-preparation.mjs';
export function currentDesign(rule,page,{point,pre,steps,result,data=[],role=rule.角色,priority,priorityReason,type,calculation=null,state,proof=[],review}){
 if(!priority||!priorityReason||!type||!review)throw Error('作者必须明确本条优先级、类型及语义复核判断');
 const p={场景标识:`SC-${fingerprint([rule.规则标识,point,pre,steps,result]).slice(0,14).toUpperCase()}`,规则标识:[rule.规则标识],来源:rule.来源,页面:rule.页面,执行角色:role,目标端:page.endName,入口:page.file,入口证据:proof,验证子项:point,场景:`验证${page.name}的${point}`,用例类型:type,优先级:priority,优先级依据:priorityReason,计算:calculation,尚缺内容:[],说明:review,用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result],备注:data.map(s=>'测试数据：'+s)},...(state?{状态转换:state}:{})};
 selectPreparation(p,pre.map((条件,i)=>({条件,用途:i?'状态隔离':'入口权限',必要性:i?`${point}依赖本条已明确的对象状态：${条件}`:`本条由${role}通过${page.name}的实际入口执行`,关联步骤:[1]})),{删去条件的影响:review,优先级判断:priorityReason});
 recordPreparationReview(p,review);return p;
}
