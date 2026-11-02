import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='host-center.html'||r.条款!=='仅统计正常推流时长，暂停期间不计'||!r.上下文.includes('跨自然日按平台业务时区拆分，数据在 5 分钟内更新'))return [];
 const result=[],base=['主播H1(ID1001)本人正常登录，认证通过、当前公会G1关系有效且无变更，开播权限开启；没有其他本期直播数据','本条采用测试环境实际配置的平台业务时区TZ，不假定某个固定时区；业务时钟和推流状态由测试工具受控，关闭其他后台补录和时长改写'],evidence=extraction.规则.filter(x=>x.页面[0]==='host-center.html'&&/当日累计有效直播时长|最高 100%|满 3 小时|未达标/.test(x.条款)).flatMap(x=>x.来源);
 const add=(point,pre,steps,expected)=>result.push({执行角色:'主播',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证主播中心${point}的统计结果`,用例类型:'逻辑校验',入口证据:evidence,用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[expected]}});
 const today=['进入主播中心','选择今日统计周期'];
 add('暂停三十分钟不计入有效时长',['平台业务日2026年10月12日，S1仅包含正常推流120分钟、暂停30分钟、恢复正常推流30分钟，结束时刻12:00；总经过时间180分钟，结束五分钟后数据已更新'],[...today,'查看当日有效天进度'],'当日有效天进度为2h30m/3h');
 add('暂停期间不使三小时经过时间达标',['平台业务日2026年10月12日，S1仅包含正常推流120分钟、暂停30分钟、恢复正常推流30分钟，结束时刻12:00；结束五分钟后数据已更新'],[...today,'查看当日有效天标题达标标记'],'当日有效天标题后不显示✅');
 add('跨业务日只纳入本日三十分钟',['S1从TZ下2026年10月11日23:30正常推流至10月12日00:30，中途没有暂停；当前TZ时间10月12日00:35，统计已更新；观察设备本地时区设置为与TZ不同的时区，但不改变服务端业务时钟'],[...today,'查看当日有效天进度'],'当日有效天进度为0h30m/3h');
 add('跨业务日不合并成一个有效天',['S1从TZ下2026年10月11日22:00正常推流至10月12日02:00，中途没有暂停；当前TZ时间10月12日02:05，统计已更新；当前G1关系从10月10日开始，两日各正常推流120分钟'],['进入主播中心','选择本月统计周期','查看本月有效天数'],'本月有效天数为0天');
 add('结束后五分钟内更新有效时长',['平台业务日2026年10月12日，S1全程正常推流180分钟，于TZ时间12:00结束；结束前主播中心缓存当日有效天进度为0h/3h，尚未读取本场结果','从结束时刻开始计时，到12:05期间没有新增正常推流、暂停、关系变更或其他时长输入'],[...today,'在TZ时间12:05查看当日有效天进度'],'当日有效天进度为3h/3h');
 return result;
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-host-effective-duration-clock.mjs`)}));
