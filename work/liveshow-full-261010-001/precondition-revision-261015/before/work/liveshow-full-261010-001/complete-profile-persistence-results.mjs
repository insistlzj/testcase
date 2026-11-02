import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const out=[];if(page.endName!=='用户App'||r.条款!=='- 头像和昵称修改后进入平台风控检测，通过后生效；检测不通过时保留原资料。其他资料直接保存。')return out;
 const proof=(key,re)=>extraction.规则.filter(x=>x.页面[0]===key&&re.test(x.条款)).flatMap(x=>x.来源);
 const add=(point,key,pre,steps,result)=>out.push({执行角色:'普通用户',目标端:'用户App',页面:[key],入口:index.页面[key].file,用例契约:{前置条件:['普通用户U1已正常登录，当前可编辑本人资料；没有其他设备修改资料，测试服务正常，所有字段均满足已确认输入要求',...pre],操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证个人资料在${point}场景下的保存数据`,用例类型:'业务流程',入口证据:[...proof('profile-edit.html',/保存|风控|生效/),...proof('profile.html',/当前账号头像|编辑资料/)]});
 add('昵称风控失败保留已保存昵称','profile.html',['U1原已保存昵称为“用户甲”；本次只修改昵称为“用户乙”，头像未修改，测试配合本次风控返回不合规，保存不成功'],['进入编辑资料页','输入昵称用户乙','点击保存按钮','查看本次不合规提示','点击编辑资料页返回按钮','查看本人我的页面昵称'],'本人已保存昵称仍为“用户甲”');
 for(const success of [true,false])add(`头像风控${success?'通过更新':'失败保留'}已保存头像`,'profile.html',['U1原已保存头像为可识别内容的有效图片“头像甲.png”，本次选择内容不同且可正常读取的图片“头像乙.png”，昵称未修改',`测试配合本次头像风控返回${success?'通过并成功保存':'不合规且不保存'}，所有其他服务正常`],['进入编辑资料页','点击修改头像入口','选择图片头像乙.png','点击保存按钮',...(success?[]:['查看本次不合规提示','点击编辑资料页返回按钮']),'查看本人我的页面头像'],`本人头像内容为${success?'头像乙.png':'原头像甲.png'}的图片内容`);
 for(const [field,old,value,step,result]of [['签名','旧签名甲','新签名乙','输入签名新签名乙','签名为“新签名乙”'],['地区','Jakarta','Kuala Lumpur','输入地区Kuala Lumpur','地区为“Kuala Lumpur”'],['性别','不公开','女','选择性别女','性别为女'],['生日','1990年1月2日','1999年1月2日','选择生日1999年1月2日','生日日期为1999年1月2日']])add(`${field}直接保存后重新读取`,'profile-edit.html',[`U1原已保存${field}为${old}，本次仅修改${field}为${value}；头像与昵称均保持原值，本次保存服务成功`],['进入编辑资料页',step,'点击保存按钮','点击编辑资料入口',`查看${field}当前已保存值`],result);
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-profile-persistence-results.mjs`)}));
