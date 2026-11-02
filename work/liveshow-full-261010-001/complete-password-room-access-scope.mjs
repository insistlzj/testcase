import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='views/live-room-host-password/access-scope.html')return [];
 const pre=['执行角色为已认证主播H1本人，正常登录并正在主持当前密码房场次S1，公会关系及双重直播权限有效，平台密码房功能开启；H1已创建粉丝团F1','S1当前已保存的在广场展示为开启，仅粉丝团成员可进入直播间为关闭；房间密码1234有效，本条期间不结束直播、不改密码或其他资料'];
 const open=['点击全部功能入口','点击访问范围入口'];
 const proof=extraction.规则.filter(x=>x.页面[0]==='views/live-room-host-password/more-actions.html'&&x.条款.startsWith('选择访问范围')).flatMap(x=>x.来源);
 const item=(point,steps,result)=>({执行角色:'所属主播H1本人',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证当前密码房S1访问范围编辑的${point}`,用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:[...open,...steps],预期结果:[result]},入口证据:proof});
 const reenter=['点击全部功能入口','点击访问范围入口'];
 if(r.条款==='点击确认 -> 设置生效并关闭')return [item('确认访问范围保存广场关闭',['点击在广场展示开关，切换为关闭','点击访问范围确认按钮',...reenter,'查看在广场展示开关'],'在广场展示开关为关闭'),item('确认访问范围保存成员开启',['点击仅粉丝团成员可进入直播间开关，切换为开启','点击访问范围确认按钮',...reenter,'查看成员限制开关'],'仅粉丝团成员可进入直播间开关为开启'),item('确认访问范围关闭当前编辑视图',['点击在广场展示开关，切换为关闭','点击访问范围确认按钮','查看当前访问范围视图'],'当前访问范围视图已关闭')];
 if(r.条款==='关闭或点击遮罩 -> 不保存')return ['关闭按钮','遮罩'].flatMap(exit=>[item(`${exit}放弃广场修改`,['点击在广场展示开关，切换为关闭',`点击访问范围${exit}`,...reenter,'查看在广场展示开关'],'在广场展示开关仍为开启'),item(`${exit}放弃成员限制修改`,['点击仅粉丝团成员可进入直播间开关，切换为开启',`点击访问范围${exit}`,...reenter,'查看成员限制开关'],'仅粉丝团成员可进入直播间开关仍为关闭')]);
 if(r.条款==='两个开关相互独立，并将确认值保存为下次默认值')return [item('修改广场不改成员限制',['点击在广场展示开关，切换为关闭','点击访问范围确认按钮',...reenter,'查看成员限制开关'],'仅粉丝团成员可进入直播间开关仍为关闭'),item('修改成员限制不改广场',['点击仅粉丝团成员可进入直播间开关，切换为开启','点击访问范围确认按钮',...reenter,'查看在广场展示开关'],'在广场展示开关仍为开启')];
 return [];
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-password-room-access-scope.mjs`)}));
