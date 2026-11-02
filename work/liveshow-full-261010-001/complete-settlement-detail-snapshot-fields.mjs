import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 const key=r.页面[0],host=key==='admin-settlement-record-detail.html';
 if(![key==='admin-settlement-record-detail.html',key==='admin-guild-settlement-record-detail.html'].some(Boolean))return [];
 const object=host?'主播':'公会',out=[],pre=['平台财务管理员A1本人正常登录，具备本条分成批次详情查询权限','已成功上传并锁定本条独立批次B1；批次记录ID为B1，导入快照备注为十月结算丙，上传人为后台账号A2，上传时间为2026年10月11日10时00分00秒；A1是当前查询者，未参与该次导入',host?'B1只有主播H1（ID70001，所属公会G1）分成10 USD、主播H2（ID70002，所属公会G2）分成20 USD两条有效明细；两个不同主播，没有重复ID':'B1只有公会G1（名称原公会甲、ID80001）分成10 USD、公会G2（名称原公会乙、ID80002）分成20 USD两条有效明细；两个不同公会，没有重复ID','当前查询时钟为2026年10月13日10时00分00秒；无明细修正或其他批次混入；本条时间只作样本，不定义业务时区或界面排版'];
 const add=(point,field,result,extra=[],type='功能需求')=>out.push({执行角色:'平台财务管理员A1本人',目标端:'管理后台',入口:page.file,入口证据:currentPageEvidence([key]),验证子项:point,场景:`验证${object}分成批次详情的${point}`,用例类型:type,用例契约:{前置条件:[...pre,...extra],操作步骤:[`进入${object}分成批次B1详情`,`查看${field}`],预期结果:[result]}});
 if(r.字段==='批次信息'&&r.条款==='备注、记录 ID、上传人和上传时间取导入快照')for(const [field,result]of [['分成备注','十月结算丙'],['记录ID','B1'],['上传人','后台账号A2'],['上传时间','2026年10月11日10时00分00秒']])add(`${object}详情${field}取导入快照`,`批次信息中的${field}`,`${field}对应导入快照值${result}`);
 if(r.字段===(host?'主播人数':'公会数量')&&r.条款===(host?'去重主播明细数':'去重公会明细数'))add(`${object}详情去重数量显示`,r.字段,`${r.字段}为2`);
 if(host&&r.字段==='主播明细'){
  add('主播明细关联本行主播','H1明细的主播','该明细对应本条导入快照中的主播账号H1');
  add('主播明细关联本行公会','H1明细的所属公会','H1明细所属公会为G1');
  add('主播明细显示本行金额','H1明细的分成金额','H1明细分成金额为10 USD');
 }
 if(!host&&r.字段==='公会明细'){
  add('公会明细显示本行名称','G1明细的公会名称','G1明细公会名称为原公会甲');
  add('公会明细显示本行ID','G1明细的公会ID','G1明细公会ID为80001');
  add('公会明细显示本行金额','G1明细的分成金额','G1明细分成金额为10 USD');
 }
 if(['BR-5B5C36F1723DC8','BR-21B0D977D3FA2A'].includes(r.规则标识))for(const field of ['批次备注','明细金额'])add(`${object}详情${field}只读`,`${field}可编辑性`,`${field}不可在本条分成批次详情中修改`);
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-settlement-detail-snapshot-fields.mjs`)));
