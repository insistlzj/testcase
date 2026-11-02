import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='guild-profile.html')return [];
 const out=[],base=['公会长A1正常登录，当前仅管理启用公会G1(ID3001)，公会长账号ID1001与公会ID不同；当前G1名称“原公会甲”、有效在会主播仅H1(ID2001)','资料保存服务及网络正常，没有其他人同时修改资料、公会关系或主播关系'];
 const add=(point,pre,steps,result,extra={})=>out.push({执行角色:'公会长',目标端:'公会App',入口:page.file,验证子项:point,场景:`验证公会长修改本公会资料时${point}的结果`,用例类型:'业务流程',用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]},...extra});
 if(r.条款==='平台创建，永久只读')add('资料页公会ID没有编辑能力',[],['进入当前公会资料页','查看公会ID编辑能力'],'公会ID为只读，不可编辑');
 if(r.条款==='支持 JPG、PNG、WebP')for(const [type,file] of [['JPG','公会标志甲.jpg'],['PNG','公会标志乙.png'],['WebP','公会标志丙.webp']])add(`${type}公会Logo保存后可读取`,[`准备内容可辨的有效${type}图片文件“${file}”，G1旧Logo为不同图片；当前公会名称和简介符合保存规则`],['进入当前公会资料页','点击更换公会Logo入口',`选择图片文件${file}`,'点击保存资料按钮','重新进入当前公会资料页','查看当前公会Logo'],`公会Logo为“${file}”的图片内容`,{入口证据:extraction.规则.filter(x=>x.页面[0]==='guild-profile.html'&&/更新当前公会资料/.test(x.条款)).flatMap(x=>x.来源)});
 if(r.条款==='不改变公会 ID 和公会关系'){
  const steps=['进入当前公会资料页','输入公会名称新公会甲','点击保存资料按钮'];
  add('资料修改后仍使用原公会ID',[],[...steps,'重新进入当前公会资料页','查看公会ID'],'公会ID仍为3001');
  add('资料修改不改变在会主播关系',[],[...steps,'进入当前公会主播成员列表','选择在会列表','查看当前主播ID列表'],'当前公会在会主播仍仅包含ID2001',{页面:['guild-member-list.html'],入口:index.页面['guild-member-list.html'].file,入口证据:extraction.规则.filter(x=>x.页面[0]==='guild-member-list.html'&&/当前或历史|当前公会/.test(x.条款)).flatMap(x=>x.来源)});
 }
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-guild-profile-logo-and-identity.mjs`)}));
