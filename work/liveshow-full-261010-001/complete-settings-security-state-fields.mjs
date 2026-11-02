import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='settings.html')return [];
 const proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]&&/密码|通知权限|系统通知/.test(x.条款)).flatMap(x=>x.来源);
 const make=(point,pre,steps,result)=>({执行角色:'管理本人账号安全设置的用户U1本人',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证U1账号安全前提确定时${point}的设置结果`,用例类型:'逻辑校验',用例契约:{前置条件:['U1当前账号会话有效，当前在本人设置页；无其他设备并发资料更新，账号及权限服务正常',...pre],操作步骤:steps,预期结果:[result]},入口证据:proof});
 if(['第三方登录且未绑定手机号或邮箱时，“设置密码”禁用','第三方登录且未绑定手机号或邮箱时，不能设置密码'].includes(r.条款))return [make('纯第三方未绑定账号禁用设置密码',['U1通过Google登录，手机号与邮箱均未绑定，尚未设置密码'],['查看登录密码的设置密码入口'],'设置密码入口处于禁用状态')];
 if(r.条款==='展示手机系统通知权限状态：未开启、已拒绝或已开启')return [['未开启','本设备从未申请通知权限'],['已拒绝','本设备已拒绝通知授权且未另行开启'],['已开启','本设备当前已授予通知权限']].map(([state,pre])=>make(`本人系统通知${state}状态`,[pre],['查看本人设置页系统通知状态'],`系统通知状态为${state}`));
 if(r.条款==='系统通知已拒绝 -> 点击后提示前往手机系统设置，提供暂不开启和前往设置')return [make('通知拒绝后提供暂不开启',['本设备当前通知授权为已拒绝'],['点击系统通知入口','查看引导弹窗按钮'],'引导弹窗提供暂不开启按钮'),make('通知拒绝后提供前往设置',['本设备当前通知授权为已拒绝'],['点击系统通知入口','查看引导弹窗按钮'],'引导弹窗提供前往设置按钮')];
 if(r.条款==='已授权时显示已开启')return [make('通知授权后设置页已开启',['本设备当前已授予通知权限'],['查看系统通知状态'],'系统通知状态为已开启')];
 if(r.条款==='手机号、邮箱和登录密码直接展示在设置页')return [make('设置直接提供已绑定手机号字段',['U1已绑定手机号+6281234567890、邮箱user.one@example.com并已设置密码'],['查看设置页手机号字段'],'设置页存在本人已绑定手机号字段'),make('设置直接提供已绑定邮箱字段',['U1已绑定手机号+6281234567890、邮箱user.one@example.com并已设置密码'],['查看设置页邮箱字段'],'设置页存在本人已绑定邮箱字段'),make('设置直接提供登录密码状态字段',['U1已绑定手机号+6281234567890、邮箱user.one@example.com并已设置密码'],['查看设置页登录密码状态字段'],'设置页存在本人登录密码状态字段')];
 return [];
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-settings-security-state-fields.mjs`)}));
