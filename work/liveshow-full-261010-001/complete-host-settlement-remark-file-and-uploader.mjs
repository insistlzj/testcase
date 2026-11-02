import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 const ids=['BR-8F51BC689B9083','BR-2C4E8AD8DCA357','BR-6C7B5DABA72D5A'];
 if(!ids.includes(r.规则标识))return [];
 const out=[],pre=['平台财务管理员A1本人正常登录，具备主播分成上传和查询权限，当前位于主播分成上传弹窗','当前正式模板T0可供准备测试文件；文件F1按T0制作，全部字段合法，只有主播H1的一条有效明细，金额10 USD；H1已存在于主播账户余额中','本条为独立上传测试，F1从未导入；无并发上传、无其他分成入账；服务正常，本次导入可通过全部主播ID与模板校验'];
 const add=(point,remark,steps,result,extra=[],type='逻辑校验')=>out.push({执行角色:'平台财务管理员A1本人',目标端:'管理后台',入口:page.file,入口证据:currentPageEvidence(['admin-settlement-record.html']),验证子项:point,场景:`验证主播分成上传的${point}`,用例类型:type,用例契约:{前置条件:[...pre,`本条分成备注测试值为${remark===null?'空值':`“${remark}”`}`,...extra],操作步骤:steps,预期结果:[result]}});
 const upload=remark=>['清空分成备注输入框',...(remark===null?[]:[`输入分成备注“${remark}”`]),'选择本条文件F1','点击确认上传操作'];
 if(r.规则标识==='BR-8F51BC689B9083'){
  add('备注为空不生成分成记录',null,[...upload(null),'查看主播分成记录列表'],'本次上传没有新增主播分成记录',[],'异常用例');
  for(const n of [1,99,100]){const value='甲'.repeat(n);add(`${n}字备注可导入并完整保存`,value,[...upload(value),'查看本次新增分成记录的分成备注'],`本次新增记录的分成备注完整显示${n}个“甲”字，内容与本条输入一致`);}
  const value='甲'.repeat(101);add('101字备注不能原样保存',value,[...upload(value),'查看主播分成记录列表及本次上传结果'],'不存在分成备注完整等于本条101字输入的新增记录',['本条只验证最长100字限制，不预设超长输入被截断还是被拒绝'], '异常用例');
 }
 if(r.规则标识==='BR-2C4E8AD8DCA357')for(const ext of ['XLSX','XLS','CSV'])add(`${ext}合法模板文件可上传`,'十月结算甲',[...upload('十月结算甲'),'查看本次新增的主播分成记录'],'本次上传新增一条对应F1的主播分成记录',[`本条文件F1为真实可解析的${ext}文件，按当前${ext}适用模板制作；文件内容与扩展名一致，不使用仅改名文件`],'业务流程');
 if(r.规则标识==='BR-6C7B5DABA72D5A'){
  const steps=[...upload('十月结算甲'),'查看本次新增分成记录的上传人'];
  add('上传人记录当前后台账号','十月结算甲',steps,'本次新增记录的上传人为本条确认上传的后台账号A1',['文件由财务账号A2在线下准备，A2未登录本次后台；记录不得将文件准备者当作上传人']);
  add('上传时间记录确认导入时刻','十月结算甲',[...upload('十月结算甲'),'查看本次新增分成记录的上传时间'],'本次新增记录的上传时间对应本条确认导入时刻T1',['本条使用可控业务时钟：文件制作时间T0早于确认导入时刻T1；点击确认上传时业务时钟固定为T1=2026年10月13日14时30分00秒；本条上传至成功期间不推进该时钟，不预设界面日期排版']);
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-host-settlement-remark-file-and-uploader.mjs`)));
