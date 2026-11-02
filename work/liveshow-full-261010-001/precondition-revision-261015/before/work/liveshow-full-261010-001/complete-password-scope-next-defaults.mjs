import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='views/live-room-host-password/access-scope.html'||r.条款!=='两个开关相互独立，并将确认值保存为下次默认值')return [];
 const proof=extraction.规则.filter(x=>x.页面[0]==='start-live.html'&&(/两个开关|默认读取上次确认值/.test(x.条款))||x.页面[0]==='live-room-host-password.html'&&x.条款.includes('结束直播')).flatMap(x=>x.来源);
 return ['广场','成员'].map(field=>({执行角色:'所属主播H1本人',目标端:'用户App',入口:page.file,页面:['start-live.html'],验证子项:`本场确认访问范围下次默认${field}`,场景:`验证H1本场访问范围确认后下次开播房型采用${field}设置`,用例类型:'逻辑校验',用例契约:{前置条件:['已认证主播H1本人正常登录，正主持密码房S1，账号与公会关系正常，双重直播权限及平台密码房开关开启；已创建粉丝团F1，本条没有配置或权限并发变更','S1在广场展示原为开启，成员限制原为关闭，房间密码1234；本条只修改并确认两个访问范围开关，结束后进入下次开播设置但不实际再次开播'],操作步骤:['点击全部功能入口','点击访问范围入口','点击在广场展示开关，切换为关闭','点击仅粉丝团成员可进入直播间开关，切换为开启','点击访问范围确认按钮','点击结束直播入口','点击二次确认中的结束直播按钮','返回本人我的页面','点击开始直播入口','进入开播设置页','点击房型设置入口','选择密码房',field==='广场'?'查看在广场展示开关':'查看仅粉丝团成员可进入直播间开关'],预期结果:[field==='广场'?'下次密码房设置的在广场展示开关默认为关闭':'下次密码房设置的仅粉丝团成员可进入直播间开关默认为开启']},入口证据:proof}));
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-password-scope-next-defaults.mjs`)}));
