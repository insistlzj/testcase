import {currentDesign} from './reviewed-current-design.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const base='work/liveshow-regenerate-261015-001',d=base+'/user',script=base+'/author-user-settings-fields.mjs',check=await runGeneratorPreflight(process.cwd());
const login='用户已登录当前正常账号，可从我的进入设置';
const review='以当前设置条款及其已授权、已拒绝视图定义的业务约束为依据。联系方式使用执行前已记录的实际绑定测试联系方式，检查明确的保留区号或账号部分脱敏，不编造掩码位数。系统权限和应用开关分别准备，不把开播提醒等同于系统授权；独立切换只核对本条设置值，不据此声称真实手机推送已送达或整条通知链路已完成。语言仅验证选择及抽屉交互，不引入翻译质量或纯视觉测试。';
const rows=[
 ['BR-10AF911AF2305F','settings.html','验证绑定手机展示时保留原国家地区区号','绑定手机区号',['当前账号已绑定测试手机号；执行前由准备人员从实际绑定操作记录完整号码及国家地区区号，原号码至少含8位本地数字'],['进入设置','查看手机号显示的区号'],'手机号国家地区区号与已记录实际绑定区号一致'],
 ['BR-10AF911AF2305F','settings.html','验证绑定手机号码中间部分经过脱敏','绑定手机脱敏',['当前账号已绑定测试手机号；执行前由准备人员从实际绑定操作记录完整号码及国家地区区号，原号码至少含8位本地数字'],['进入设置','查看手机号中间部分'],'手机号中间部分以脱敏字符展示'],
 ['BR-0143B09B3D2B3F','settings.html','验证已绑定邮箱的账号部分经过脱敏','绑定邮箱脱敏',['当前账号已绑定可接收测试邮件的实际邮箱，执行前记录完整邮箱；邮箱账号部分不少于8字符'],['进入设置','查看邮箱账号部分'],'邮箱账号部分以脱敏字符展示'],
 ['BR-AB972BA4F3DA29','settings.html','验证已有登录密码时展示修改入口','已设密码操作名称',['当前账号已设置登录密码'],['进入设置','查看登录密码操作名称'],'操作名称为修改密码'],
 ...['手机号','邮箱'].map(contact=>['BR-0F8743AADC8959','settings.html',`验证仅绑定${contact}的无密码账号可设置密码`,'设置密码入口可用条件',[`当前账号仅绑定${contact}、另一联系方式未绑定，尚未设置登录密码`],['进入设置','查看设置密码操作'],'设置密码操作可点击']),
 ['BR-26EF3A7BFDF8B7','settings.html','验证没有语言历史时默认使用印度尼西亚语','默认应用语言',['本次为没有历史语言偏好的新安装或已清除应用数据的测试设备；登录过程中未切换语言'],['进入设置','查看语言字段'],'语言字段为Bahasa Indonesia'],
 ['BR-801ED7643B2F28','settings.html','验证点击语言打开可选语言抽屉','语言选择入口',[],['进入设置','点击语言','查看当前打开的选择区域'],'显示语言选择抽屉'],
 ...['中文','English','Bahasa Indonesia','Bahasa Melayu'].map(lang=>['BR-D57B4C521A7AF1','settings.html',`验证选择${lang}后语言抽屉关闭`,'语言选择后的抽屉状态',[`当前语言不是${lang}`],['进入设置','点击语言',`选择${lang}`,'查看语言选择抽屉状态'],'语言选择抽屉已关闭']),
 ...[['关闭','开启'],['开启','关闭']].map(([before,after])=>['BR-4E06929D4343A2','settings.html',`验证系统已授权时站外通知可从${before}切换为${after}`,'站外通知开关操作',[`设备系统通知权限已授权，当前账号站外通知开关为${before}`],['进入设置',`点击站外通知开关使其${after}`,'查看站外通知开关状态'],`站外通知开关为${after}`]),
 ...['开启','关闭'].flatMap(reminder=>[['关闭','开启'],['开启','关闭']].map(([before,after])=>['BR-826D12FF146897','views/settings/notification-granted.html',`验证站外通知${after}后开播提醒保持${reminder}`,'通知开关相互独立',[`设备系统通知权限已授权；站外通知当前${before}，开播提醒当前${reminder}`],['进入设置',`点击站外通知开关使其${after}`,'查看开播提醒开关状态'],`开播提醒开关仍为${reminder}`])),
 ['BR-F2E441429250B8','views/settings/notification-denied.html','验证系统已拒绝时开启站外通知提示调整系统权限','拒绝系统权限后的操作',['测试设备系统通知权限已拒绝，当前站外通知关闭'],['进入设置','点击站外通知开关','查看提示内容'],'提示前往手机系统设置开启通知权限'],
 ['BR-F2E441429250B8','views/settings/notification-denied.html','验证拒绝系统通知后取消引导不启用站外通知','权限引导取消后的开关',['测试设备系统通知权限已拒绝，当前站外通知关闭'],['进入设置','点击站外通知开关','点击暂不开启','查看站外通知开关状态'],'站外通知开关保持关闭']
];
const byRule=new Map();for(const row of rows){const a=byRule.get(row[0])||[];a.push(row);byRule.set(row[0],a);}
console.log(await publishSourceContracts(d,(r,page,x,index)=>(byRule.get(r.规则标识)||[]).map(([,file,description,point,pre,steps,result])=>{
 const p=currentDesign(r,index.页面[file],{description,point,pre:[login,...pre],steps,result,proof:x.规则.filter(q=>['BR-26EF3A7BFDF8B7','BR-4E06929D4343A2','BR-364F12931A8BDE'].includes(q.规则标识)||q.页面[0]==='views/settings/notification-denied.html').flatMap(q=>q.来源),priority:'P2',priorityReason:'账号设置的隐私展示、可用入口及通知配置隔离',type:'功能需求',review});p.页面=[file];return p;
}),script));console.log(await refineContracts('user',()=>undefined));await assertGeneratorPreflightCurrent(process.cwd(),check);
