import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='guild-message-compose.html'||r.条款!=='发送对象和内容按确认时快照生成记录')return [];
 const common=['执行角色为公会长A1本人，正常登录公会App，可管理启用G1并发送消息和移除本会主播，无平台管理权限锁定','G1恰有三个当前在会主播H1(1001，主播甲)、H2(1002，主播乙)、H3(1003，主播丙)，三人账号正常且均未直播，H3无待审核退会申请；另有H4(2004，外会丁)属于其他公会G2，不属于G1','消息正文为唯一文本SNAP-M02图片通知，初始没有同正文记录；无并发发送、成员变化或改名，消息与图片服务可用'];
 const send=['进入本公会新建运营消息页','点击全体主播按钮','输入消息正文：SNAP-M02图片通知'];
 const confirm=['点击发送消息按钮','查看二次确认接收人数为3人','点击确认发送按钮'];
 const view=['进入本公会运营消息列表','点击正文为SNAP-M02图片通知的本次记录'];
 const proof=extraction.规则.filter(x=>['guild-message-compose.html','guild-message-detail.html','guild-messages.html','guild-host-detail.html','guild-member-list.html'].includes(x.页面[0])&&/图片|快照|只读|确认|接收|主播|管理|消息记录/.test(x.条款)).flatMap(x=>x.来源);
 const make=(point,pre,steps,result)=>({执行角色:'发送并查看本公会运营消息的公会长A1本人',目标端:'公会App',页面:['guild-message-detail.html'],入口:index.页面['guild-message-detail.html'].file,验证子项:point,场景:`验证确认发送的消息${point}与原记录一致`,用例类型:'业务流程',用例契约:{前置条件:[...common,...pre],操作步骤:steps,预期结果:[result]},入口证据:proof});
 return [make('运营消息本次发送保留确认附图',['本条使用实际合法JPG文件work/liveshow-full-261010-001/guild/test-fixtures/photo.jpg，确认发送时该图片已上传完成'],[...send,'上传消息图片：photo.jpg',...confirm,...view,'查看本次消息附图'],'本次消息附图为确认发送时photo.jpg的图片内容'),make('运营消息移除后保留发送时三人名称名单',['本条不附图；确认发送时接收范围为本会H1、H2、H3'],[...send,...confirm,'进入本公会在会主播列表','点击H3(ID1003)主播详情','点击主播详情管理按钮','点击移出公会按钮','点击移出公会二次确认的确认按钮',...view,'查看接收人名称列表'],'本次消息接收人名称集合仍为主播甲、主播乙、主播丙')];
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-message-snapshot-image-and-names.mjs`)}));
