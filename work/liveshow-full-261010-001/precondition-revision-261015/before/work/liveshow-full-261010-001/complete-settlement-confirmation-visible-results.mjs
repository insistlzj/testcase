import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 const out=[],host=r.页面[0]==='admin-settlement-record.html',object=host?'主播':'公会';
 const add=(point,pre,steps,result,type='业务流程')=>out.push({执行角色:'平台财务管理员A1本人',目标端:'管理后台',入口:page.file,入口证据:currentPageEvidence(r.页面),验证子项:point,场景:`验证${object}分成确认上传的${point}`,用例类型:type,用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}});
 if(['BR-F3A01D28F3DB55','BR-AF309919DB04FE'].includes(r.规则标识))add(`${object}有效文件确认后不经过数据预览`,['平台财务管理员A1本人正常登录，具备本端分成上传及查询权限；服务正常，无其他上传或账户变化',`当前位于${object}分成上传弹窗，分成备注已输入本条独立值“无预览结算甲”；已选择文件F1，F1按当前正式模板制作，全部字段合法，只有O1分成10 USD、O2分成20 USD两条明细，两个不同ID都在${object}账户余额中；文件未曾导入`],['点击确认上传操作','查看本次确认上传至生成记录期间是否出现文件数据预览页面或弹窗'],'本次确认上传至生成记录期间不出现文件数据预览页面或弹窗');
 if(r.规则标识==='BR-0F728D5E2D78BB')add('确认上传展示全部公会失败行号ID原因',['平台财务管理员A1本人正常登录，具备公会分成上传权限，当前位于上传弹窗','文件F1按当前正式公会分成模板制作；第8行公会ID80008、第9行公会ID80009均不在公会账户余额中，其他行的公会ID均存在；全部其他字段及文件结构合法','第8行、第9行是本条全部失败行，文件此前未导入；服务正常、无并发上传或账户变更'],['输入分成备注“公会错误结算甲”','选择文件F1','点击确认上传操作','查看本次失败反馈中的全部行号、公会ID和原因'],'本次全部错误行号与公会ID配对集合为(8,80008)、(9,80009)，两行原因均为对应ID不在公会账户余额中','异常用例');
 if(r.规则标识==='BR-F3A01D28F3DB55')add('确认上传反馈全部主播失败行号ID',['平台财务管理员A1本人正常登录，具备主播分成上传权限，当前位于上传弹窗','文件F1按当前正式主播分成模板制作；第8行主播ID77219999、第9行主播ID77330000均不在主播账户余额中；77219999对应账号存在于普通用户中但无主播账户余额记录；全部其他行的主播ID及字段合法','第8行、第9行是本条全部失败行，文件此前未导入；服务正常、无并发上传或账户变更'],['输入分成备注“主播错误结算甲”','选择文件F1','点击确认上传操作','查看本次失败反馈中的全部错误行号和主播ID'],'本次全部错误行号与主播ID配对集合为(8,77219999)、(9,77330000)','异常用例');
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-settlement-confirmation-visible-results.mjs`)));
