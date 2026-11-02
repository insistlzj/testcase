import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(r.页面[0]!=='guild-application-form.html'||r.条款!=='切换证件类型 -> 清空已上传的证件正面和反面照片，需要重新上传')return [];
 return [['KTP','SIM','ktp'],['SIM','KTP','sim']].flatMap(([from,to,asset])=>['正面','反面'].map(side=>({执行角色:'申请入会普通用户U1本人',目标端:'用户App',入口:page.file,验证子项:`证件${from}切到${to}清空${side}`,场景:`验证未提交申请在证件类型由${from}切换为${to}后${side}图片重置`,用例类型:'状态转换',用例契约:{前置条件:['普通用户U1本人正常登录，尚无主播身份或公会关系，也没有处理中入会申请；当前已选择启用公会G1并进入未提交的本人申请表',`当前证件类型为${from}，已经上传并预览本轮${asset}正甲.png和${asset}反甲.png；本条不重新上传图片、不提交申请，亦无其他表单变更`],操作步骤:[`点击证件类型${to}单选项`,`查看证件${side}上传区域`],预期结果:[`证件${side}区域已清空原${from}图片`]} })));
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-application-document-switch.mjs`)}));
