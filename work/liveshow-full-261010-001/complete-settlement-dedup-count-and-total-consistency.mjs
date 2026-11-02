import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 const hostPages=['admin-settlement-record.html','admin-settlement-record-detail.html'],guildPages=['admin-guild-settlement-record.html','admin-guild-settlement-record-detail.html'],key=r.页面[0],host=hostPages.includes(key),detail=key.endsWith('-detail.html');if(![...hostPages,...guildPages].includes(key))return [];
 const object=host?'主播':'公会',countField=host?'主播人数':'公会数量',out=[];
 const add=(point,pre,steps,result)=>out.push({执行角色:'平台财务管理员A1本人',目标端:'管理后台',入口:page.file,入口证据:currentPageEvidence([key]),验证子项:point,场景:`验证${object}分成的${point}`,用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}});
 if(r.字段===countField&&/去重/u.test(r.条款))add(`${object}${detail?'详情':'批次'}同ID多条明细只计一人或一会`,['平台财务管理员A1本人正常登录，具备本条分成记录和详情查询权限',`当前存在已成功导入并锁定的独立批次B1，只有三条有效明细：${object}O1（ID${host?'70001':'80001'}）10 USD、同一O1再一条20 USD、${object}O2（ID${host?'70002':'80002'}）30 USD；O1两条明细指向同一个实际ID，O2为另一个ID，均为有效对象`,'本条直接核对已导入批次的计数字段，不测试模板是否允许直接提交重复ID文件，也不推定重复ID文件的提示或校验策略'],[detail?`进入${object}分成批次B1详情`:`进入${object}分成记录列表`,`查看B1的${countField}`],`B1的${countField}为2，不按三条明细计为3`);
 if(detail&&r.字段==='分成总金额'&&/批次/u.test(r.条款))add(`${object}详情总额与所属批次一致`,['平台财务管理员A1本人正常登录，具备分成记录列表和详情查询权限',`已成功导入并锁定批次B1，只有${object}O1分成10 USD、${object}O2分成20 USD两条明细；B1列表的批次总金额为30 USD；没有其他明细、并发修改或其他批次混入`],[`进入${object}分成记录列表`,'查看B1批次总金额',`进入${object}分成批次B1详情`,'查看详情分成总金额并对比B1批次总金额'],'B1详情分成总金额与本批次列表的30 USD一致');
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-settlement-dedup-count-and-total-consistency.mjs`)));
