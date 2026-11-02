import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='guild-operation-account-select.html')return [];
 const base=['公会长A1本人正常登录公会App，当前管理启用G1，已从G1运营送礼记录进入账号选择页；本条期间没有并发账号、名称、关系或日期变更',
 'G1恰有三个运营账号：O1(ID5001，名称AlphaOne，登录账号Op123)、O2(ID5002，名称BetaTwo，登录账号Op456)、O3(ID5003，名称GammaThree，登录账号Op789)；G2另有O4(ID6001，名称AlphaForeign，登录账号Other123)，不属于G1；所列账号正常且查询服务可用'];
 const proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]).flatMap(x=>x.来源);
 const make=(point,pre,steps,result,target=r.页面[0])=>({执行角色:'选择本公会运营账号的公会长A1本人',目标端:'公会App',页面:[target],入口:index.页面[target].file,验证子项:point,场景:`验证当前公会运营账号选择的${point}`,用例类型:'逻辑校验',用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]},入口证据:[...proof,...(target==='guild-operation-gift-records.html'?extraction.规则.filter(x=>x.页面[0]===target&&['运营账号','日期范围'].includes(x.字段)).flatMap(x=>x.来源):[])]});
 const search=word=>[`清空运营账号搜索框`,`输入运营账号搜索词${word}`];
 if(r.字段==='搜索'&&r.条款==='按运营账号名称或登录账号模糊匹配')return [make('选择账号名称片段只匹配本会O1',['没有已选账号'],[...search('Alpha'),'查看搜索结果账号集合'],'搜索结果仅包含O1'),make('选择账号登录名片段匹配O1',['没有已选账号'],[...search('p12'),'查看搜索结果账号集合'],'搜索结果仅包含O1')];
 if(r.条款==='分别表示搜索结果数和所有已选账号数')return [make('选择账号结果数不等于已选数',['进入选择页时已选O2，其他账号未选'],[...search('Alpha'),'查看搜索结果数量'],'搜索结果数量为1'),make('选择账号已选数包含筛选外O2',['进入选择页时已选O2，其他账号未选'],[...search('Alpha'),'查看已选数量'],'已选数量为1'),make('选择账号多选后已选数为二',['进入选择页时没有已选账号，当前搜索框为空'],['点击O1账号行','点击O2账号行','查看已选数量'],'已选数量为2')];
 if(r.条款==='支持多选')return [make('选择账号O1和O2同时勾选',['进入选择页时没有已选账号，当前搜索框为空'],['点击O1账号行','点击O2账号行','查看已选账号集合'],'已选账号集合为O1、O2')];
 if(['全选作用于全部运营账号','全选作用于全部运营账号，取消全选清空选择'].includes(r.条款))return [make('选择账号全选包含筛选外账号',['进入选择页时没有已选账号'],[...search('Alpha'),'点击全选运营账号按钮','清空运营账号搜索框','查看已选账号集合'],'已选账号集合为O1、O2、O3'),...(r.条款.includes('取消全选')?[make('选择账号取消全选清空全部选择',['进入选择页时G1的O1、O2、O3均已选择'],[...search('Alpha'),'点击取消全选运营账号按钮','清空运营账号搜索框','查看已选数量'],'已选数量为0')]:[])];
 if(r.条款==='取消全选清空选择'||r.条款==='取消全选 -> 清空选择')return [make('选择账号取消全选清空全部选择',['进入选择页时G1的O1、O2、O3均已选择'],[...search('Alpha'),'点击取消全选运营账号按钮','清空运营账号搜索框','查看已选数量'],'已选数量为0')];
 if(['完成 -> 返回送礼记录，回填账号并保留日期条件','完成 -> 返回送礼记录','回填账号并保留日期条件'].includes(r.条款))return [make('选择账号完成返回送礼记录',['当前已选O1、O2；此前送礼记录日期为自定义2026年10月11日至12日'],['点击完成按钮','查看当前页面'],'当前页面为G1运营送礼记录','guild-operation-gift-records.html'),make('选择账号完成回填O1和O2',['当前已选O1、O2；此前送礼记录日期为自定义2026年10月11日至12日'],['点击完成按钮','查看送礼记录的运营账号筛选对象'],'运营账号筛选对象为O1、O2','guild-operation-gift-records.html'),make('选择账号完成保留原日期',['当前已选O1、O2；此前送礼记录日期为自定义2026年10月11日至12日'],['点击完成按钮','查看送礼记录日期范围'],'日期范围仍为2026年10月11日至12日','guild-operation-gift-records.html')];
 if(r.字段==='头像 / 名称 / 登录账号'&&['显示当前公会运营账号资料','此处显示登录账号，不是账号 ID'].includes(r.条款)){
  const pre=['执行角色为公会长，使用当前来源规定的查看视角','公会长正在为G1选择运营账号；G1账号O1头像O1.jpg、名称“运营甲”、登录账号ops1001；另有G2账号O2且不得归G1选择','本轮图片素材实际位置：/Users/geekonup/testcase/work/liveshow-full-261010-001/guild/test-fixtures/O1.jpg'];
  const field=(point,step,result)=>({执行角色:'公会长',目标端:'公会App',入口:page.file,验证子项:point,场景:`验证当前G1的${point}`,用例类型:'功能需求',用例契约:{前置条件:pre,操作步骤:['进入选择运营账号（多选）页面',step],预期结果:[result]},入口证据:proof});
  const login=field('当前公会运营账号资料呈现','查看头像 / 名称 / 登录账号区域的当前公会运营账号资料','O1登录账号显示为ops1001');
  return r.条款==='此处显示登录账号，不是账号 ID'?[login]:[login,field('选择账号名称采用本会O1资料','查看O1名称','O1名称为运营甲'),field('选择账号头像采用本会O1资料','查看O1头像','O1头像为O1.jpg的图片内容')];
 }
 return [];
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-operation-selection-search-count-and-return.mjs`)}));
