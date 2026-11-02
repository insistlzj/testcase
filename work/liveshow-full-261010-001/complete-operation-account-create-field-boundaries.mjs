import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='guild-operation-account-compose.html')return [];
 const out=[],base=['公会长C1(ID1001)本人正常登录，当前管理启用公会G1，具有创建运营账号及发放权限；每条使用独立清洁数据，所有本条准备的登录账号在全平台均未使用，G1没有同名运营新甲','当前G1创建运营账号表单已打开且未提交，名称已填运营新甲，登录账号已填Operate123，初始密码仍为默认123456//，账号状态启用；本条不重新打开或重置表单，没有并发发放、额度修改或其他账号创建'],cap='当前新账号月额度100金币且本月已获得0；G1月额度300金币，本月对其他运营账号已成功发放100金币，本次公会月剩余额度200金币',add=(point,steps,result,options={})=>out.push({执行角色:'公会长本人',目标端:'公会App',入口:page.file,验证子项:point,场景:`验证公会创建运营账号${point}的结果`,用例类型:'逻辑校验',用例契约:{前置条件:[...base,options.cap||cap,options.noAvatar?'头像尚未选择':'头像已选择可解码的photo.png',options.defaultCoins?'初始发放字段保持本次新建页原默认值，未作人工修改':'初始发放数量已填0金币',...(options.pre||[])],操作步骤:steps,预期结果:[result]},...(options.extra||{})});
 const submit=steps=>[...steps,'点击确认创建按钮','查看当前页面'];
 if(r.字段==='头像'&&r.条款==='必填')add('未选择运营头像不能创建',submit([]),'当前页面仍为创建运营账号页',{noAvatar:true});
 if(r.条款==='JPG、PNG、WebP，选择后预览')for(const file of ['photo.jpg','photo.png','公会标志丙.webp'])add(`运营头像${file.endsWith('.jpg')?'JPG':file.endsWith('.png')?'PNG':'WebP'}选择后预览`,[`选择头像图片${file}`,'查看头像预览'],`头像预览内容与本次选择的${file}一致`);
 if(r.条款==='必填，最多 30 字符'){
  add('运营名称空值不能创建',submit(['清空名称输入框']),'当前页面仍为创建运营账号页');
  const value='营'.repeat(30);add('运营名称三十字符可创建',submit([`输入名称${value}`]),'当前页面为运营账号列表',{pre:[`本条30字符名称${value}在G1尚不存在，其余字段保持合法`]});
 }
 if(r.条款==='必填，8-20 位英文字母或数字，可只用其中一种或两种组合'){
  for(const n of [8,20])for(const [kind,value]of [['仅字母','A'.repeat(n)],['仅数字','1'.repeat(n)],['字母数字','Ab'+'1'.repeat(n-2)]])add(`运营登录账号${n}位${kind}可创建`,submit([`输入登录账号${value}`]),'当前页面为运营账号列表');
  add('运营登录账号空值不能创建',submit(['清空登录账号输入框']),'当前页面仍为创建运营账号页');
 }
 if(r.条款==='如修改，须为 8-20 位，至少包含字母、数字、符号中的 2 种'){
  for(const [label,value]of [['七位','Ab'+'1'.repeat(5)],['二十一位','Ab'+'1'.repeat(19)],['仅字母','Abcdefgh'],['仅数字','12345678'],['仅符号','!@#$%^&*']])add(`运营初始密码${label}不能创建`,submit([`输入初始密码${value}`]),'当前页面仍为创建运营账号页');
  for(const n of [8,20])for(const [kind,value]of [['字母数字','Ab'+'1'.repeat(n-2)],['字母符号','Ab'+'!'.repeat(n-2)],['数字符号','12'+'!'.repeat(n-2)]])add(`运营初始密码${n}位${kind}可创建`,submit([`输入初始密码${value}`]),'当前页面为运营账号列表');
 }
 if(r.条款==='初始发放虚拟金币，默认 0，非负且不超过本次可发额度'){
  add('运营初始发放默认零',['查看初始发放金币字段'],'初始发放金币为0',{defaultCoins:true});
  add('运营初始发放负数不能创建',submit(['输入初始发放金币-1']),'当前页面仍为创建运营账号页');
  add('运营初始发放超一金币不能创建',submit(['输入初始发放金币101']),'当前页面仍为创建运营账号页');
 }
 if(r.条款==='取账号月剩余额度与公会月剩余额度的较小值，单位为金币')for(const [a,g]of [[100,200],[200,100],[100,100]])add(`创建额度账号${a}公会${g}取小值`,['查看最多可发放金币'],`最多可发放计算结果为min(${a}, ${g})=${Math.min(a,g)}金币`,{cap:`当前新账号月额度${a}金币且本月已获得0；G1月额度300金币，本月对其他运营账号已合法成功发放${300-g}金币，公会月剩余额度${g}金币`,extra:{计算:{公式:'最多可发放 = min(账号月剩余额度, 公会月剩余额度)',数据范围:'当前G1新建运营账号的本月有效额度',结果单位:'金币',证据:[0],变量:[{名称:'A',数值:a,单位:'金币',业务含义:'新账号月剩余额度'},{名称:'G',数值:g,单位:'金币',业务含义:'当前公会月剩余额度'}],表达式:{运算:'min',参数:[{变量:'A'},{变量:'G'}]},最终值:Math.min(a,g)}}});
 return out;
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-operation-account-create-field-boundaries.mjs`)}));
