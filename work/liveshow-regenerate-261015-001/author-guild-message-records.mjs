import {currentDesign} from './reviewed-current-design.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const base='work/liveshow-regenerate-261015-001',d=base+'/guild',script=base+'/author-guild-message-records.mjs',check=await runGeneratorPreflight(process.cwd());
const review='依据当前公会运营消息及选择主播的条款逐项设计。列表和详情均按本次消息记录身份定位，测试名称和文本不是产品固定值；人数由当前公会有效主播的明确集合计算，排除其他公会及已经退出者。已发送记录由有权限的公会长通过正常发送流程准备，保留实际发送时间、发送者、接收集合及正文作为独立测试数据，不从待测详情回抄为预期。每条只观察一个字段；不由详情只读推断后台不存在其他入口，不规定未确认的摘要截断长度。';
const login='公会长已登录当前可管理公会并有运营消息查看和发送权限';
const hosts='当前公会只有三名有效主播H1、H2、H3，已记录实际ID；H1名称主播甲，H2名称主播乙，H3名称主播丙；另有已退会H4及其他公会主播H5，期间没有关系、账号或权限变更';
const message='准备人员已通过本端正常发送流程向全体主播发送且仅发送本轮消息M1，正文为本周直播安排甲、接收集合为H1/H2/H3；已记录M1实际记录定位信息、实际发送时间T及发送公会长名称，不从待测详情取值；正文唯一，期间无其他消息发送';
const rows=[
 ['BR-3E4BBC71830BFD','guild-message-compose.html','验证选择全体主播时显示当前接收人数','全体主播预计接收数',[hosts],['进入新建运营消息','点击全体主播','查看预计接收人数'],'预计接收人数为3'],
 ['BR-3E4BBC71830BFD','guild-message-compose.html','验证全体消息发送前再次确认接收人数','全体主播人数二次确认',[hosts],['进入新建运营消息','点击全体主播','输入消息内容本周直播安排甲','点击发送消息','查看确认弹窗接收人数'],'确认弹窗接收人数为3'],
 ['BR-37C03B81DAC7EC','guild-message-detail.html','验证已发送全体消息详情保留接收范围','已发送消息接收范围',[hosts,message],['进入运营消息列表','打开正文为本周直播安排甲的本轮M1详情','查看发送对象'],'发送对象为全体主播'],
 ['BR-37C03B81DAC7EC','guild-message-detail.html','验证全体消息详情记录实际接收人数','已发送消息实际人数',[hosts,message],['进入运营消息列表','打开本轮M1详情','查看实际接收人数'],'实际接收人数为3'],
 ['BR-BEF898144407DF','guild-message-detail.html','验证消息详情展示实际发送时刻','消息详情发送时间',[hosts,message],['进入运营消息列表','打开本轮M1详情','查看发送时间'],'发送时间与已记录的实际发送时间T一致'],
 ['BR-2F8C2A0087B824','guild-message-detail.html','验证消息详情展示实际执行发送者','消息详情发送人',[hosts,message],['进入运营消息列表','打开本轮M1详情','查看发送人'],'发送人为已记录的实际发送公会长名称'],
 ['BR-D71C64605F3B0C','guild-message-detail.html','验证发送后的正文按原消息完整展示','消息正文快照',[hosts,message],['进入运营消息列表','打开本轮M1详情','查看正文'],'正文为本周直播安排甲'],
 ['BR-AD0B159A4385CD','guild-host-select.html','验证选择主播时显示当前账号名称','选择主播名称',[hosts],['进入新建运营消息','点击指定主播','输入主播H1的完整ID','查看H1行的名称'],'主播名称为主播甲'],
 ['BR-F7EAA8F644B5F0','guild-host-select.html','验证选择主播时以账号唯一ID识别同名成员','选择主播唯一标识',['当前公会有两名名称均为同名主播甲、实际系统ID不同的有效主播H1、H2，已记录二者不同的实际ID；没有其他名称匹配者'],['进入新建运营消息','点击指定主播','输入同名主播甲','查看两名主播的ID'],'两行主播ID与已记录的实际ID集合一致'],
 ['BR-C13E6697D163C5','guild-message-compose.html','验证选定主播完成后回到消息编辑页','选择完成的返回页面',[hosts],['进入新建运营消息','点击指定主播','输入主播H2的完整ID','点击H2行','点击完成','查看当前页面'],'当前页面为新建运营消息'],
 ['BR-48614BDCF57F37','guild-host-select.html','验证消息对象选择只列出当前公会主播','运营消息可选主播范围',[hosts],['进入新建运营消息','点击指定主播','清空搜索条件','查看全部可选主播的ID集合'],'可选主播ID集合与已记录的当前公会三名有效主播集合一致'],
 ['BR-8D448B318ECAAA','guild-message-detail.html','验证已发送消息详情不提供撤回操作','已发送消息撤回限制',[hosts,message],['进入运营消息列表','打开本轮M1详情','查看详情操作区域'],'详情操作区域不提供撤回消息操作']
];
const byRule=new Map();for(const row of rows){const arr=byRule.get(row[0])||[];arr.push(row);byRule.set(row[0],arr);}
console.log(await publishSourceContracts(d,(r,page,x,index)=>(byRule.get(r.规则标识)||[]).map(([,file,description,point,pre,steps,result])=>{
 const p=currentDesign(r,index.页面[file],{description,point,pre:[login,...pre],steps,result,proof:x.规则.filter(q=>['BR-A8EA2C71F1095B','BR-4BCCC5775ACDD0','BR-41D4DCA2523FFD'].includes(q.规则标识)).flatMap(q=>q.来源),priority:'P2',priorityReason:'运营消息的接收范围、记录追溯和只读约束',type:'功能需求',review});p.页面=[file];return p;
}),script));
console.log(await refineContracts('guild',()=>undefined));await assertGeneratorPreflightCurrent(process.cwd(),check);
