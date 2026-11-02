import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='guild-message-compose.html'||r.字段!=='图片'||r.条款!=='选填，最多 1 张，支持 JPG、PNG、WebP，可预览和移除')return [];
 const pre=['执行角色为公会长A1本人，正常登录，可管理启用公会G1；当前指定本会唯一昵称主播乙的H2(ID1002)发送运营消息','消息正文为唯一文本“IMAGE-M03运营通知”，初始未附图，没有同正文已发送记录；H2保持在会，上传、发送及查询服务正常，无并发操作'];
 const proof=extraction.规则.filter(x=>['guild-message-compose.html','guild-messages.html','guild-message-detail.html'].includes(x.页面[0])&&/图片|正文|记录|确认/.test(x.条款)).flatMap(x=>x.来源);
 const make=(point,data,steps,result,key='guild-message-compose.html')=>({执行角色:'发送本公会运营消息的公会长A1本人',目标端:'公会App',页面:[key],入口:index.页面[key].file,验证子项:point,场景:`验证运营消息附图${point}的输入结果`,用例类型:'逻辑校验',用例契约:{前置条件:[...pre,...data],操作步骤:steps,预期结果:[result]},入口证据:proof});
 const out=[];
 for(const [format,file]of [['JPG','photo.jpg'],['PNG','photo.png'],['WebP','back.webp']])out.push(make(`运营消息${format}合法图片可发送`,[`本条图片为本轮实际有效${format}文件work/liveshow-full-261010-001/guild/test-fixtures/${file}，只选择此一张；不以证件图内容执行身份审核`],[`上传消息图片：${file}`,'点击发送消息按钮','查看二次确认接收人为H2','点击确认发送按钮','点击本次IMAGE-M03运营通知消息记录','查看本次消息附图'],`本次消息附图为所上传${file}的图片内容`,'guild-message-detail.html'));
 out.push(make('运营消息第二次选图仍不超过一张',['图片数据为本轮实际合法JPG photo.jpg和PNG photo.png，均准备在本任务test-fixtures；本条不移除图片、不发送'],['上传消息图片：photo.jpg','上传消息图片：photo.png','查看当前消息附图数量'],'当前消息附图数量不超过1张'));
 out.push(make('运营消息已上传图片可以预览',['本条只上传本轮实际合法JPG文件work/liveshow-full-261010-001/guild/test-fixtures/photo.jpg，不发送消息'],['上传消息图片：photo.jpg','查看已上传图片的预览内容'],'已上传图片预览呈现photo.jpg的图片内容'));
 out.push(make('运营消息不附图也可发送',['本条保持图片为空，不上传或移除图片'],['点击发送消息按钮','查看二次确认接收人为H2','点击确认发送按钮','点击本次IMAGE-M03运营通知消息记录','查看本次消息附图区域'],'本次消息详情不显示附图','guild-message-detail.html'));
 return out;
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-message-image-inputs.mjs`)}));
