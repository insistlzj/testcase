import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const out=[],k=r.页面[0],t=r.条款;
 const add=(point,pre,steps,result,extra={})=>out.push({执行角色:'用户',目标端:'用户App',入口:page.file,用例契约:{前置条件:['执行角色为普通用户U1，正常登录且中文界面；本条使用本人当前设备的搜索历史',...pre],操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证${page.name}在${point}场景下的业务结果`,用例类型:'逻辑校验',...extra});
 if(k==='search.html'&&t==='进入页面 -> 自动聚焦搜索框')add('进入搜索页直接输入关键词',['当前在首页，尚未打开搜索页'],['点击搜索入口','输入关键词测试主播','查看搜索框内容'],'搜索框内容为测试主播');
 if(k==='search.html'&&t==='关键词为空 -> 提示输入，不进入搜索结果页')for(const word of ['', '   '])add(word?'全空格关键词停留搜索页':'空关键词停留搜索页',['当前在搜索页，原输入为空'],[...(word?['输入三个半角空格']:['清空搜索框']),'提交搜索','查看当前页面'],'仍停留在搜索页');
 if(k==='search.html'&&t==='相同关键词移到首位，不重复新增')add('重复搜索仅移动历史条目',['当前历史从新到旧为甲、乙、丙，各一条'],['输入关键词乙','提交搜索','点击返回搜索页入口','查看全部搜索历史'],'搜索历史顺序为乙、甲、丙');
 if(k==='search.html'&&t==='超过 10 条时删除最早一条')add('第十一条搜索淘汰最旧历史',['当前历史从新到旧为K10、K9、K8、K7、K6、K5、K4、K3、K2、K1，K11尚未使用'],['输入关键词K11','提交搜索','点击返回搜索页入口','查看全部搜索历史'],'搜索历史顺序为K11、K10、K9、K8、K7、K6、K5、K4、K3、K2');
 if(k==='search.html'&&t==='点击历史词右侧删除 -> 仅删除该条')add('删除单条搜索历史保留其他词',['当前搜索历史为甲、乙、丙，无其他历史'],['点击乙历史词右侧删除按钮','查看全部搜索历史'],'搜索历史为甲、丙');
 if(k==='search.html'&&t==='点击清空全部 -> 删除全部搜索历史并显示空状态')add('清空搜索历史没有历史词',['当前历史甲、乙、丙均已存在'],['点击清空全部按钮','查看搜索历史数量'],'搜索历史数量为0');
 if(k==='search-results.html'&&t==='无匹配结果时保留搜索框并展示空状态'){
  add('搜索无匹配仍保留输入框',['全平台不存在ID、房间号或昵称匹配NoMatch987654的账号'],['输入关键词NoMatch987654','提交搜索','查看搜索框'],'搜索输入框仍可见');
  add('搜索无匹配结果为空',['全平台不存在ID、房间号或昵称匹配NoMatch987654的账号'],['输入关键词NoMatch987654','提交搜索','查看搜索结果数量'],'搜索结果数量为0');
 }
 if(k==='search-results.html'&&t.includes('精确匹配、前缀匹配、模糊匹配依次优先'))add('搜索优先精确其次前缀最后模糊',['关键词Test；只有三个匹配账号：A用户ID1003昵称Test，B用户ID1002昵称TestOne，C用户ID1001昵称OneTestEnd；均正常且无任一黑名单关系'],['输入关键词Test','提交搜索','查看搜索结果顺序'],'搜索结果顺序为A、B、C');
 if(k==='search-results.html'&&t==='同级按用户 ID 升序')add('同级匹配按用户ID升序',['关键词Test；三个唯一匹配账号均为前缀匹配：A用户ID1003昵称TestA，B用户ID1002昵称TestB，C用户ID1001昵称TestC；均正常且无任一黑名单关系'],['输入关键词Test','提交搜索','查看搜索结果顺序'],'搜索结果顺序为C、B、A');
 if(k==='search-results.html'&&r.字段==='房间号'&&t.includes('非主播不显示')){
  add('普通用户结果没有房间号',['U2用户ID2002当前没有主播身份，账号正常且双方无拉黑关系'],['输入用户ID2002','提交搜索','查看U2结果的房间号'],'U2搜索结果不显示房间号');
  add('主播结果展示本人房间号',['H2用户ID2002当前有主播身份，房间号6002；账号正常且双方无拉黑关系，无其他账号匹配2002'],['输入用户ID2002','提交搜索','查看H2结果的房间号'],'H2搜索结果房间号为6002');
 }
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-search-results.mjs`)}));
