import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 const out=[],common=['公会长C1本人已正常登录，账号启用，管理启用公会G1(ID3001)，没有并发资料、账号或消息修改'];
 const add=(point,pre,steps,result,pages=[])=>out.push({执行角色:'公会长C1本人',目标端:'公会App',页面:[r.页面[0]],入口:page.file,入口证据:currentPageEvidence([r.页面[0],...pages]),验证子项:point,场景:'验证当前公会可执行操作按明确规则保存对应数据',用例类型:'逻辑校验',用例契约:{前置条件:[...common,...pre],操作步骤:steps,预期结果:[result]}});
 if(r.规则标识==='BR-E037215AEE5DE3'){
  for(const [field,value]of [['公会名称','新公会甲'],['公会简介','新简介甲']])add(`保存后重新进入读取新${field}`,['G1原名称原公会甲，原简介原简介甲，原Logo为公会标志甲.jpg；主播H1在G1关系有效',`本条只修改${field}，其余字段均合法且不变`],['进入公会资料页',`清空${field}`,`输入${field}${value}`,'点击保存资料按钮','点击返回入口','进入公会资料页',`查看${field}`],`${field}为${value}`);
  add('保存后重新进入读取新公会Logo',['原Logo为本轮公会标志甲.jpg；新素材为work/liveshow-full-261010-001/guild/test-fixtures/公会标志乙.png，合法可解码PNG且与原图不同；名称原公会甲、简介原简介甲均合法'],['进入公会资料页','点击更换公会Logo入口','选择本轮公会标志乙.png','点击保存资料按钮','点击返回入口','进入公会资料页','查看公会Logo'],'公会Logo为本轮选择的公会标志乙.png');
 }
 if(r.规则标识==='BR-A15CA196F77183')add('运营消息501字符不能保存超长正文',['G1仅H1为当前可接收消息主播；当前创建新消息并选择全体主播，无附图、无同内容已发送记录','本条输入501个ASCII字母A，不含换行和空格；501个字符的完整输入可逐字核对，发送服务正常'],['进入新建运营消息页','选择全体主播','清空文字内容','输入501个ASCII字母A','点击发送消息按钮','查看当前发送校验与确认状态','点击确认发送按钮（仅在出现二次确认时执行）','进入运营消息列表','查看本次正文的已保存记录'],'本次没有保存超过500字符的运营消息正文',['guild-messages.html']);
 if(r.规则标识==='BR-8EEAA422E4D1B8')for(const scope of ['本公会','其他公会'])add(`登录账号与${scope}既有账号重复不创建`,[
  `平台已有运营账号O1，登录账号AlphaOp01，属于${scope==='本公会'?'G1':'启用G2(ID3002)'}；本条准备的重复登录账号格式合法，G1没有其他账号创建或发放操作`,
  '新建表单头像为work/liveshow-full-261010-001/guild/test-fixtures/运营甲.png，名称新运营甲，初始密码123456//，初始虚拟金币0；平台与公会额度足够、服务正常，只有账号唯一性不满足'
 ],['进入本公会运营账号列表','点击创建运营账号入口','选择头像运营甲.png','输入名称新运营甲','输入登录账号AlphaOp01','点击确认创建按钮','返回本公会运营账号列表','查看是否存在本次新建名称新运营甲'],'G1运营账号列表没有新增本次名称新运营甲的账号',['guild-operation-accounts.html']);
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-profile-message-and-unique-account.mjs`)));
