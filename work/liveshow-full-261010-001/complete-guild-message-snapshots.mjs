import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='guild-message-detail.html')return [];
 const proof=extraction.规则.filter(x=>['guild-message-detail.html','guild-messages.html','guild-message-compose.html'].includes(x.页面[0])&&/消息记录 ->|按确认时快照|不支持编辑|本次发送时间/.test(x.条款)).flatMap(x=>x.来源);
 const pre=['公会长C1本人正常登录，管理启用公会G1(ID2001，公会甲)，有运营消息查看权限；C1在发送时及当前均名为公会长甲，另一公会长C2名为公会长乙','C1在上述时间向当时G1全体主播H1(ID3001，发送时昵称主播甲)及H2(ID3002，发送时昵称主播乙)成功发送唯一记录M1，正文运营通知甲；当时实际接收人数2人，发送范围全体主播','当前H1已经退出G1且改名为主播丁，H2仍在G1，新增H3(ID3003，主播丙)现在在G1；M2为2026年10月12日10:05向H2单独发送的对照记录，正文运营通知乙；没有并发成员、消息或账号资料变化'];
 const make=(point,extra,steps,result)=>({执行角色:'查看本公会历史消息的公会长C1本人',目标端:'公会App',入口:index.页面['guild-messages.html'].file,验证子项:point,场景:`验证C1查看已发送M1运营通知时${point}的快照结果`,用例类型:'逻辑校验',用例契约:{前置条件:[...pre,...extra],操作步骤:['进入G1运营消息列表','选择本月','点击2026年10月11日10:05正文为运营通知甲的M1记录',...steps],预期结果:[result]},入口证据:proof});
 if(r.条款==='发送时的接收范围和实际人数')return [make('历史运营消息采用原发送范围',['M1没有附图'],['查看发送对象范围'],'M1发送对象范围为全体主播'),make('历史运营消息接收人数不随退会增员变化',['M1没有附图'],['查看M1接收人数'],'M1实际接收人数为2人')];
 if(r.条款==='指定接收人的名称列表，按发送时快照展示'){
  const common=['C1另在2026年10月10日10:05向当时名为主播甲的H1指定发送唯一M0，正文定向通知甲，没有附图；当前H1已改名并退会'];
  const p=make('指定消息名称采用发送时主播昵称',common,['查看接收人名称列表'],'M0接收人名称为主播甲');p.用例契约.操作步骤[2]='点击2026年10月10日10:05正文为定向通知甲的M0记录';return [p];
 }
 if(r.条款==='本次发送时间')return [make('运营消息详情时间取原成功发送',['M1没有附图'],['查看M1发送时间'],'M1发送时间对应2026年10月11日10:05')];
 if(r.条款==='执行发送的公会长名称')return [make('运营消息发送人采用实际发送公会长',['M1没有附图'],['查看M1发送人'],'M1发送人为公会长甲')];
 if(r.条款==='发送时的文字内容')return [make('运营消息正文采用所选历史记录',['M1没有附图'],['查看M1完整正文'],'M1正文为运营通知甲')];
 if(r.条款==='发送时附带的图片，无图片时不显示')return [make('运营消息无附图不显示图片',['M1没有附图'],['查看M1图片内容区'],'M1详情不显示附图'),make('运营消息保留发送时附图',['M1发送时附带图片photo.png，图片中有该测试素材的唯一标记；M2附图为其他图片，本条按M1发送时图片准备对照资源'],['查看M1附图并与M1发送时photo.png对照'],'M1附图与发送时photo.png的图片内容一致')];
 if(r.条款==='详情只读')return [make('运营消息详情没有修改已发送记录的入口',['M1没有附图'],['查看M1详情的操作区域'],'M1详情不提供编辑或撤回操作')];
 if(r.条款==='接收人后续退会不改变历史记录')return [make('主播退会后运营消息仍可打开',['M1没有附图，M1形成时H1尚未退会'],['查看当前消息详情正文'],'当前仍可读取M1正文运营通知甲')];
 return [];
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-message-snapshots.mjs`)}));
