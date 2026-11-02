import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(page.endName!=='用户App'||r.页面[0]!=='host-gift-gallery.html')return [];
 const pre=['普通用户U1(ID2001)本人正常登录，查看H1(ID2101,Alpha2101)礼物展馆，H2(ID2102,Beta2102)为另一主播；礼物和收礼查询已同步，网络正常，无并发变化','当前目录只有普通礼物G1(ID1001,礼物甲,截图甲.jpg)、定制G2(ID1002,礼物乙,截图乙.jpg)、幸运G3(ID1003,礼物丙,截图甲.jpg)，初始均有效上架；H1历史非运营成功记录仅有G1共3件、G2共2件、G3共4件；幸运返奖不改变赠送件数','另有H1的G1失败100件、已撤销50件、运营账号虚拟赠送200件；H2另成功收到G2共300件，不属于H1；每条独立准备同样的样本，不串行叠加'];
 const proof=currentPageEvidence(['host-home.html','host-gift-gallery.html']);
 const make=(point,steps,result,extra=[],target='host-gift-gallery.html')=>({执行角色:'普通用户U1本人',目标端:'用户App',页面:[target],入口:index.页面[target].file,入口证据:proof,验证子项:point,场景:'验证主播礼物展馆按有效历史件数保留数据',用例类型:'逻辑校验',用例契约:{前置条件:[...pre,...extra],操作步骤:steps,预期结果:[result]}});
 if(r.规则标识==='BR-432248748111E2')return [['G1',3],['G2',2],['G3',4]].map(([gift,n])=>make(`H1展馆${gift}件数不借用其他礼物与主播`,['进入H1礼物展馆',`查看礼物${gift}收到数量`],`${gift}收到数量为${n}件`));
 if(r.规则标识==='BR-5BEE3EA739596E')return [make('H1展馆成功真实礼物件数排除运营与失败',['进入H1礼物展馆','查看累计收到件数'],'H1累计收到件数计算结果为3+2+4=9件')];
 if(r.规则标识==='BR-ABC9702C1D5E54')return [make('H1普通礼物件数排除失败与撤销',['进入H1礼物展馆','查看G1收到数量'],'G1收到数量为3件')];
 if(r.规则标识==='BR-CE085AD780A334')return [make('H1幸运礼物数量按件数不按返奖',['进入H1礼物展馆','查看G3收到数量'],'G3收到数量为4件',['G3单件价格10金币，本批赠送4件产生返奖20金币；返奖流水不是另外一笔赠送'])];
 if(r.规则标识==='BR-D0DFC3CE88B3C2')return [make('H1已下架G1仍保留历史三件',['进入H1礼物展馆','查看G1收到数量'],'G1收到数量仍为3件',['本条开始G1已经被平台下架；下架前上述历史成功记录保持，H1下架后没有新成功赠送']),make('H1已下架G1仍保留图鉴记录',['进入H1礼物展馆','查看G1礼物卡片'],'礼物展馆仍包含历史礼物甲G1',['本条开始G1已经被平台下架；下架前上述历史成功记录保持，H1下架后没有新成功赠送'])];
 if(r.规则标识==='BR-346E110CE9982D')return [make('H1礼物展馆返回不切换其他主播',['进入H1礼物展馆','点击返回入口','查看返回的主播主页昵称'],'返回主播主页昵称为Alpha2101',[],'host-home.html')];
 if(r.规则标识==='BR-557D34146B987B')return [make('H1主页展馆入口与展馆三类进度一致',['进入H1主播主页','查看礼物展馆入口种类进度','点击礼物展馆入口','查看展馆礼物种类进度'],'H1主页入口和展馆的礼物种类进度均为3/3')];
 return [];
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-gallery-historical-gift-eligibility.mjs`)));
