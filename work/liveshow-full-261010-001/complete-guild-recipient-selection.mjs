import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='guild-host-select.html')return [];
 const pre=['公会长C1本人正常登录，当前管理启用G1(ID2001)，具有运营消息发送权限；G1当前仅有有效主播H1(ID3001，昵称音乐甲)、H2(ID3002，昵称音乐乙)和H3(ID4003，昵称舞蹈丙)','H4(ID3004，昵称音乐丁)已退会，H5(ID3005，昵称音乐戊)仅属于G2；当前新建运营消息已选择指定主播，尚未选择具体接收人，搜索服务正常，没有并发主播资料或关系变化'];
 const proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]||x.页面[0]==='guild-message-compose.html'&&/指定|全体主播或/.test(x.条款)).flatMap(x=>x.来源);
 const make=(point,steps,result,dest=null)=>({执行角色:'为G1运营消息选择接收人的公会长C1本人',目标端:'公会App',入口:page.file,...(dest?{页面:[dest]}:{}),验证子项:point,场景:`验证C1为新运营消息${point}时的单一结果`,用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:[...steps],预期结果:[result]},入口证据:proof});
 if(r.条款==='按当前公会主播名称或 ID 模糊匹配')return [make('运营接收人昵称局部搜索限定当前关系',['输入主播昵称关键词音乐','查看当前搜索结果'],'搜索结果仅包含H1音乐甲和H2音乐乙'),make('运营接收人ID局部搜索限定当前关系',['输入主播ID关键词300','查看当前搜索结果'],'搜索结果仅包含H1音乐甲和H2音乐乙')];
 if(r.条款==='当前搜索结果人数')return [make('运营接收人数量随匹配结果更新',['输入主播昵称关键词音乐','查看主播数量'],'当前搜索结果人数为2人')];
 if(r.条款==='仅可选 1 人，选中行显示勾选')return [make('运营接收人第二次选择只勾选新账号',['点击H1音乐甲行','点击H2音乐乙行','查看当前选中标记'],'当前仅H2音乐乙行显示勾选')];
 if(r.条款==='完成后回填消息发送对象'||r.条款==='完成 -> 回填新建运营消息')return [make('运营接收人完成回填所选H2',['点击H2音乐乙行','点击完成按钮','查看新建消息的已选主播'],'已选主播为H2音乐乙','guild-message-compose.html')];
 if(r.条款==='未选择时提示选择主播')return [make('运营接收人未选择完成给出提示',['点击完成按钮','查看本次提示'],'本次提示要求选择主播')];
 return [];
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-recipient-selection.mjs`)}));
