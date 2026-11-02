import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(page.endName!=='用户App'||r.规则标识!=='BR-BFB91A7004D315')return [];
 const base={执行角色:'普通用户U1本人',目标端:'用户App',页面:r.页面,入口:page.file,入口证据:currentPageEvidence(['live-plaza.html'])};
 return [['热门','点击热门分类页签'],['新人','点击新人分类页签'],['直播分类Music','点击已启用直播分类Music']].map(([kind,action],i)=>({...base,验证子项:`直播广场${kind}切换采用新查询结果`,场景:'验证切换筛选后刷新直播列表',用例类型:'功能需求',用例契约:{前置条件:['U1正常登录且可浏览广场；Music是平台配置并在当前广场提供选择的启用直播分类；本条测试服务仅固定本次查询响应，不由样本推定热门排名、新人期限或分类业务口径','初始直播列表仅有主播H0(ID2100)的场次S0；本次对应切换查询成功返回唯一直播中的主播H'+(i+1)+'(ID'+(2101+i)+')、场次S'+(i+1)+'，没有其他数据或并发列表更新'],操作步骤:['进入直播广场页面',action,'查看切换查询完成后的直播列表'],预期结果:[`刷新后的直播列表场次集合仅为S${i+1}`]}}));
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-live-plaza-list-refresh.mjs`)));
