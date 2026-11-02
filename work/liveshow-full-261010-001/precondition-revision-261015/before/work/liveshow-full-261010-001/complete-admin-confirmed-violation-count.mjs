import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(r.页面[0]!=='admin-host-list.html'||r.条款!=='已确认违规记录数，不含不成立或已作废')return [];
 return [[2,'其中2条已确认违规、1条结论不成立、3条已作废'],[0,'其中3条结论不成立、3条已作废，没有已确认违规']].map(([n,records])=>({执行角色:'平台管理员A1本人',目标端:'管理后台',入口:page.file,验证子项:`主播违规${n}条不计不成立及作废`,场景:`验证主播H1的违规统计仅累计${n}条已确认记录`,用例类型:'逻辑校验',用例契约:{前置条件:['平台管理员A1正常登录，具备主播列表查看权限；已认证主播H1(ID3001)当前正常且属于G1，另有H2(ID3002)用于区分统计对象',`H1仅有6条关联违规审核或举报记录，${records}；H2另有9条已确认违规记录；所有记录已同步，无新的审核、撤销或处置变更`],操作步骤:['进入管理后台主播列表','点击重置按钮','在主播昵称或ID输入框输入3001','点击查询按钮','查看H1(ID3001)记录的违规次数'],预期结果:[`H1的违规次数为${n}`]}}));
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-confirmed-violation-count.mjs`)}));
