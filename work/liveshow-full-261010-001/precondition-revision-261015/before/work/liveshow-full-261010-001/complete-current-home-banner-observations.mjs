import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',script=family+'/complete-current-home-banner-observations.mjs';
await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,ex,index){
 if(r.规则标识!=='BR-DF1662C0CCE5D9')return [];
 const proof=currentPageEvidence(['live-plaza.html','admin-placement-detail.html']);
 const base=['普通非运营用户U1(ID1001)本人已登录，已处理首次通知说明，不存在遮挡首页的其他弹窗；展示服务、素材读取和网络正常','外部准备：有展位配置权限的平台管理员P1本人在展位详情保存唯一启用配置P100，位置为直播广场运营位；左侧序号1为B1，素材含唯一内容标识活动甲，目标为APP已有充值页面；序号2为B2，素材含唯一内容标识活动乙，目标为APP已有福利中心；两项素材已合法上传且实际可读取','P100展示周期为2026年10月14日至15日，两项共用；管理员已于10月10日保存成功，配置与素材投放同步完成，无其他同位置配置、排期冲突、配置变更或账号差异'];
 const add=(point,pre,steps,result)=>({执行角色:'普通用户U1本人',目标端:'用户App',页面:['live-plaza.html'],入口:page.file,验证子项:point,场景:'验证首页Banner采用当前平台投放配置',用例类型:'逻辑校验',入口证据:proof,用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]}});
 const out=[add('首页Banner展示B1配置素材',['当前平台业务日期为2026年10月14日，本条观察轮播的B1项'],['进入首页直播广场','查看Banner的B1项素材'],'B1项展示当前配置的活动甲素材'),add('首页Banner按当前序号轮播',['当前平台业务日期为2026年10月14日，P100两项均在投放周期内；不改变轮播配置，不设定无来源的切换秒数'],['进入首页直播广场','查看Banner完整一轮轮播的素材顺序'],'一轮轮播顺序为活动甲、活动乙')];
 for(const [label,date,on] of [['开始日前','2026年10月13日',false],['开始日','2026年10月14日',true],['结束日','2026年10月15日',true],['结束日后','2026年10月16日',false]])out.push(add('首页Banner'+label+'投放范围',['本条受控平台业务日期为'+date+'；平台业务时区固定，配置不变化，不以修改手机时间替代平台业务日期；展示服务按该业务日期完成当前投放计算'],['进入首页直播广场','查看首页Banner投放内容'],on?'当前首页Banner包含P100的活动甲投放内容':'当前首页Banner不包含P100的活动甲投放内容'));
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(family+'/user',author,script)));
