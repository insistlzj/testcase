import fs from 'node:fs/promises';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/user`;
function author(r,page,extraction,index){
 if(r.页面[0]!=='profile.html'||r.条款!=='在昵称下方最多展示 5 个当前有效且已佩戴的勋章，不足 5 个不占位，没有可展示勋章时隐藏该区域'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const proof=extraction.规则.filter(x=>['profile.html','my-decoration.html'].includes(x.页面[0])&&!x.来源.some(e=>e.证据类型==='当前MainBasis全文条款')).flatMap(x=>x.来源),items=[];
 const base=['U1为正常登录普通用户，查看本人我的页面；U2为另一用户，佩戴自己的5枚有效勋章；当前业务时间2026-10-13 12:00，账号装扮服务正常，无并发佩戴、卸下、领取或到期','PM1至PM6均为U1已获得勋章，资源逐一绑定本轮work/liveshow-full-261010-001/user/test-fixtures/PM1.png至PM6.png，六图均可解码且内容不同；下列已佩戴数据在合法的同时最多5枚范围内；没有其他U1勋章'];
 const add=(point,pre,result,steps=['进入U1本人我的页面','查看昵称下方勋章区域'])=>items.push({执行角色:'普通用户U1本人',目标端:'用户App',页面:['profile.html'],入口:page.file,入口证据:proof,验证子项:point,场景:'验证本人勋章展示的有效佩戴范围及五枚上限',用例类型:'功能需求',用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]}});
 for(const n of [1,3,5])add(`本人${n}枚有效佩戴勋章完整展示`,[`PM1至PM${n}已佩戴且期限至10月20日；其余PM均有效但未佩戴`],`昵称下方的勋章资源集合仅为${Array.from({length:n},(_,i)=>'PM'+(i+1)).join('、')}`);
 add('本人无佩戴勋章时隐藏区域',['PM1至PM6均有效但从未佩戴'],'本人勋章区域隐藏');
 add('本人原佩戴勋章全部到期时隐藏区域',['PM1、PM2昨天仍有效且已佩戴，期限截至10月12日23:59，当前已经到期；PM3至PM6有效但未佩戴'],'本人勋章区域隐藏');
 add('本人勋章不展示到期及未佩戴资源',['PM1、PM2已佩戴且期限至10月20日；PM3原已佩戴但期限截至10月12日23:59，当前已经到期；PM4至PM6有效但未佩戴'],'昵称下方的勋章资源集合仅为PM1、PM2');
 add('第六枚不能新增后个人页仍显示原五枚',['PM1至PM5已佩戴且期限至10月20日；PM6有效但未佩戴'], '昵称下方的勋章资源集合仅为PM1、PM2、PM3、PM4、PM5',['进入U1本人我的装扮','点击已拥有','点击勋章分类','点击未佩戴PM6卡片','进入U1本人我的页面','查看昵称下方勋章区域']);
 return items;
}
console.log(JSON.stringify(await publishSourceContracts(task,author,`${family}/complete-user-profile-medal-scope.mjs`)));
const manifest=JSON.parse(await fs.readFile(`${task}/generation-input-manifest.json`));
for(const [path,role] of [[`${family}/create-profile-medal-fixtures.py`,'执行工具'],...Array.from({length:6},(_,i)=>[`${task}/test-fixtures/PM${i+1}.png`,'本次派生产物'])])if(!manifest.输入文件.some(e=>e.路径===path))manifest.输入文件.push({路径:path,角色:role,内容类型:'可准备的不同勋章图像资源；不是需求来源',允许定义业务规则:false});
for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(`${task}/generation-input-manifest.json`,JSON.stringify(manifest,null,2)+'\n');
