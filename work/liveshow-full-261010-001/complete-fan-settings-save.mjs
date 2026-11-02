import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='fan-club-settings.html')return [];
 const base=['已认证主播H1本人正常登录，当前正在编辑自己的粉丝团F1；F1名称粉丝团甲，需要关注开启，累计贡献门槛50金币；H2的F2名称粉丝团乙、门槛100金币，用于识别非本人数据',
 'H1账号正常且当前有修改F1设置的权限，保存服务及网络正常，无并发设置变更；本条不修改现有成员资格'];
 const proof=extraction.规则.filter(x=>x.页面[0]==='fan-club.html'&&x.条款==='点击粉丝团设置 -> 进入设置页'||x.页面[0]==='fan-club-settings.html'&&/最小值|最多 20|仅当前主播|仅粉丝团所属/.test(x.条款)).flatMap(x=>x.来源);
 const make=(point,steps,result,pre=[])=>({执行角色:'粉丝团所属主播H1本人',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证H1编辑F1当前设置时的${point}`,用例类型:'逻辑校验',用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]},入口证据:proof});
 if(r.条款==='校验通过并保存成功 -> 更新粉丝团加入条件')return [
 ...[0,1].map(n=>make(`保存整数贡献门槛${n}后重新读取`,[`输入累计贡献${n}`,'点击保存按钮','点击返回粉丝团入口','点击粉丝团设置入口','查看F1累计贡献字段'],`F1保存后的累计贡献门槛为${n}金币`)),
 make('关闭需要关注后重新读取',['点击需要关注开关，切换为关闭','点击保存按钮','点击返回粉丝团入口','点击粉丝团设置入口','查看F1需要关注开关'],'F1保存后的需要关注开关为关闭'),
 ...[1,20].map(n=>{const name='甲'.repeat(n);return make(`合法名称${n}字保存本人设置`,[`输入粉丝团名称${name}`,'输入累计贡献51','点击保存按钮','点击返回粉丝团入口','点击粉丝团设置入口','查看F1粉丝团名称'],`F1保存后的名称为${name}`);})];
 if(r.条款==='名称为空或累计贡献无效 -> 保存按钮不可用')return [make('累计贡献为空时禁止保存',['清空累计贡献输入框','查看保存按钮'],'保存按钮不可用')];
 if(r.条款==='数据范围：仅当前主播自己的粉丝团名称和加入条件')return [make('本人设置采用F1名称',['查看粉丝团名称字段'],'粉丝团名称字段为粉丝团甲'),make('本人设置采用F1贡献门槛',['查看累计贡献字段'],'累计贡献字段为50金币')];
 return [];
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-fan-settings-save.mjs`)}));
