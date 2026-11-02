import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='guild-join-review-detail.html')return [];
 const out=[],proof=extraction.规则.filter(x=>['guild-join-review-detail.html','guild-host-detail.html'].includes(x.页面[0])&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')&&/证件|本人照片|大图|主页|主播账号唯一/.test(x.条款)).flatMap(x=>x.来源);
 const preview=r.条款==='点击认证材料 -> 查看大图'?['本人照片','证件正面','证件反面']:r.字段==='本人照片'&&r.条款==='申请提交的本人照片，可点开大图'?['本人照片']:r.字段==='证件正面 / 反面'&&r.条款==='申请提交的证件图片，可分别查看'?['证件正面','证件反面']:[];
 for(const kind of preview){const file=kind==='本人照片'?'photo.jpg':kind==='证件正面'?'front.png':'back.webp';out.push({执行角色:'查看本公会入会申请的公会长A1本人',目标端:'公会App',入口:page.file,验证子项:`入会申请${kind}大图取本单材料`,场景:`验证公会申请J1的${kind}大图对应本次上传图片`,用例类型:'逻辑校验',用例契约:{前置条件:['公会长A1正常登录，可管理启用公会G1；当前入会申请J1来自用户U1(ID1001)，目标公会为G1，状态待公会审核','J1认证材料已提交，本人照片为photo.jpg、证件正面为front.png、反面为back.webp，三张内容不同，图片服务正常且没有并发修改',`使用本轮实际图片work/liveshow-full-261010-001/guild/test-fixtures/${file}作为该材料的受控展示数据；本条仅查看提交材料，不执行身份审核或采用图片证明认证通过`],操作步骤:['进入G1入会申请J1详情',`点击查看${kind}大图入口`,'查看材料大图内容'],预期结果:[`材料大图为J1提交的${kind}${file}图片内容`]},入口证据:proof});}
 if(['成为主播后进入该主播详情','成为主播后可进入主播详情'].includes(r.条款))out.push({执行角色:'查看已通过申请的公会长A1本人',目标端:'公会App',页面:['guild-host-detail.html'],入口:index.页面['guild-host-detail.html'].file,验证子项:'入会成功查看主页对应本次主播',场景:'验证平台终审通过后的查看主页进入本申请人的主播详情',用例类型:'业务流程',用例契约:{前置条件:['公会长A1正常登录，可管理启用公会G1；J1申请人U1(ID1001)已获平台终审通过并加入G1、获得主播身份','J1和U1当前资料已同步；G1另有主播U2(ID1002)，两人昵称不同，无移除、转会或并发账号修改'],操作步骤:['进入G1入会申请J1详情','点击查看主页入口','查看进入的主播详情ID'],预期结果:['进入的主播详情ID为本申请人1001']},入口证据:proof});
 return out;
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-join-material-preview-and-host-link.mjs`)}));
