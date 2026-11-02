import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(!['BR-E66E716590808A','BR-DF73D36243D90B','BR-12A8E2EF021D55','BR-F74CAAE84AF03D'].includes(r.规则标识))return [];
 const out=[],base=['平台财务管理员A1本人正常登录，具备公会分成上传及查询权限，当前位于公会分成上传弹窗；服务正常，无并发上传','本条使用当前正式公会分成模板T0制作文件F1，未曾导入；合法文件包含已存在于公会账户余额的G1一条明细，金额10 USD；全部字段及文件结构合法','本条测试独立执行，上传前没有与本条备注完全一致的分成记录；不预设模板列名、列序或下载按钮'];
 const upload=remark=>['清空分成备注输入框',...(remark===null?[]:[`输入分成备注“${remark}”`]),'选择文件F1','点击确认上传操作'];
 const add=(point,pre,steps,result,type='逻辑校验')=>out.push({执行角色:'平台财务管理员A1本人',目标端:'管理后台',入口:page.file,入口证据:currentPageEvidence(['admin-guild-settlement-record.html']),验证子项:point,场景:`验证公会分成上传的${point}`,用例类型:type,用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}});
 if(r.规则标识==='BR-E66E716590808A'){
  add('公会分成空备注不新增记录',base,[...upload(null),'查看公会分成记录列表'],'本次上传没有新增公会分成记录','异常用例');
  for(const n of [1,99,100]){const value='乙'.repeat(n);add(`公会分成${n}字备注完整保存`,base,[...upload(value),'查看本次新增分成记录的分成备注'],`本次新增记录的分成备注完整显示${n}个“乙”字，内容与本条输入一致`);}
  const value='乙'.repeat(101);add('公会分成101字备注不能原样保存',[...base,'本条只验证最长100字限制，不预设超长输入被截断还是拒绝'],[...upload(value),'查看公会分成记录列表及本次上传结果'],'不存在分成备注完整等于本条101字输入的新增记录','异常用例');
 }
 if(r.规则标识==='BR-DF73D36243D90B')for(const ext of ['XLSX','XLS','CSV'])add(`公会分成${ext}合法文件可上传`,[...base,`本条F1为真实可解析的${ext}文件，使用当前${ext}适用模板，内容与扩展名一致，不使用仅改名文件`],[...upload('公会十月结算甲'),'查看本次新增公会分成记录'],'本次上传新增一条对应F1的公会分成记录','业务流程');
 if(r.规则标识==='BR-12A8E2EF021D55'){
  add('公会分成上传人取当前后台账号',[...base,'F1由A2在线下制作，A2未登录本次后台'],[...upload('公会十月结算甲'),'查看本次新增记录的上传人'],'本次新增记录上传人为确认上传的后台账号A1');
  add('公会分成上传时间取确认导入时刻',[...base,'可控业务时钟在本条确认上传至成功期间固定为T1=2026年10月13日15时00分00秒；F1制作时刻早于T1；不预设界面时间排版'],[...upload('公会十月结算甲'),'查看本次新增记录的上传时间'],'本次新增记录上传时间对应本条确认导入时刻T1');
 }
 if(r.规则标识==='BR-F74CAAE84AF03D'){
  const pre=['平台财务管理员A1本人正常登录，具备公会分成上传及查询权限；当前在本条上传失败弹窗','文件F1按当前正式模板制作；仅第8行G8和第9行G9校验失败：这两个公会ID都不在公会账户余额中；其他全部数据合法；本条已完成确认上传并发生整批失败'];
  for(const [row,id]of [[8,'G8'],[9,'G9']])add(`公会分成失败第${row}行配对ID与原因`,pre,[`查看上传失败结果中第${row}行的错误数据`],`第${row}行错误数据对应公会ID${id}，原因为该ID不在公会账户余额中`,'异常用例');
  add('公会分成全部错误数据可复制',[...pre,'已打开空白纯文本编辑器，作为本条复制结果观察工具；使用文本选择与复制，不假定后台另有复制按钮'],['选择全部失败错误数据文本','复制选中文本','在已打开的纯文本编辑器输入剪贴板内容，使用粘贴操作','查看粘贴所得文本'],'粘贴所得文本内容与本次全部选中的错误数据一致','异常用例');
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-guild-settlement-upload-field-results.mjs`)));
