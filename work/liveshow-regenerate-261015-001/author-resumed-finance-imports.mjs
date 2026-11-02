import{publishSourceContracts}from'./source-contract-publisher.mjs';
import{currentDesign}from'./reviewed-current-design.mjs';
const base='work/liveshow-regenerate-261015-001',v=变量=>({变量}),op=(运算,...参数)=>({运算,参数});
function author(r,page,extraction){
 const rows=[],login='平台管理员已登录且拥有财务分成页面的上传和查询权限';
 const add=(description,point,pre,steps,result,calculation=null)=>rows.push({description,point,pre:[login,...pre],steps,result,calculation});
 const guild=page.file.includes('guild'),who=guild?'公会':'主播',a=guild?'G1':'H1',b=guild?'G2':'H2',record=guild?'admin-guild-settlement-record.html':'admin-settlement-record.html',balance=guild?'admin-guild-account-balance.html':'admin-host-account-balance.html';
 const ids=guild?{remark:'BR-E66E716590808A',sum:'BR-2BBC6B090EE48A',file:'BR-DF73D36243D90B',failed:'BR-4091AC4A1B89A6',lock:'BR-3645CCB5AACFF9',retry:'BR-9247218ADD619F',account:'BR-BF2C4EE4333E33',total:'BR-DC62ABC590A8E4'}:{remark:'BR-8F51BC689B9083',sum:'BR-154755A174C3B8',file:'BR-2C4E8AD8DCA357',failed:'BR-155207C21C0C5B',lock:'BR-472D9CE4ECFAD9',retry:'BR-50D034FB6230A2',account:'BR-332E6059CD9F90',total:'BR-8BCF8C8F1F780D'};
 const calc=(公式,变量,表达式,最终值,数据范围)=>({公式,变量:变量.map(([名称,数值,业务含义])=>({名称,数值,业务含义,单位:'USD'})),表达式,最终值,结果单位:'USD',数据范围,证据:[0]});
 const valid=[`文件F1按当前${who}分成模板准备且此前未导入，仅含${a}与${b}两条来源明细，金额10 USD和20 USD；二者均存在于“${who}账户余额”，所有模板必填字段有效`];
 const start=[`进入${page.name}并打开上传弹窗`];
 if(page.file.endsWith(record)){
 if(r.规则标识===ids.remark)for(const length of [0,1,100,101])add(`验证${who}分成备注${length}字的上传边界`,'导入备注必填和字数上限',valid,[...start,length?`输入分成备注为连续${length}个甲字`:'清空分成备注','选择文件F1','点击确认上传',`查询文件F1对应的${who}分成记录`],length===0||length===101?'不存在文件F1对应的分成记录':'存在文件F1对应的分成记录');
 if(r.规则标识===ids.file)for(const format of ['XLSX','XLS','CSV'])add(`验证${who}分成可导入合规${format}文件`,'分成文件格式白名单',[...valid,`F1为实际${format}格式，文件内容编码和列字段均符合当前模板`],[...start,'输入分成备注格式验收','选择文件F1','点击确认上传',`查询文件F1对应的${who}分成记录`],'存在文件F1对应的分成记录');
 if(r.规则标识===ids.sum)add(`验证${who}分成批次总金额汇总各明细`,'批次金额求和',valid,[...start,'输入分成备注金额核对','选择文件F1','点击确认上传','查看本次分成记录的分成总金额'],'分成总金额=30 USD',calc('第一条明细金额+第二条明细金额',[['a',10,'第一条来源明细金额'],['b',20,'第二条来源明细金额']],op('+',v('a'),v('b')),30,'仅文件F1两条有效且不重复的明细'));
 if(r.规则标识===ids.failed){
 const pre=[`失败文件F2按当前模板准备，一条${a}有效明细金额10 USD，一条不存在的${who}ID77219999明细金额20 USD；${a}账户余额原为50 USD；F2此前未上传`];
 add(`验证${who}分成一行ID无效时整批不生成记录`,'批量导入的原子性记录边界',pre,[...start,'输入分成备注失败批次验收','选择文件F2','点击确认上传',`查询F2对应${who}分成记录`],'不存在F2对应的分成记录');
 add(`验证${who}分成一行ID无效时有效行也不增加余额`,'批量导入的原子性金额边界',pre,[...start,'输入分成备注失败批次验收','选择文件F2','点击确认上传',`进入${who}账户余额并查询${a}`,'查看账户余额'],'账户余额仍为50 USD');
 }
 if(r.规则标识===ids.lock)for(const action of ['编辑','删除'])add(`验证已成功导入的${who}分成记录不可${action}`,'成功导入结果不可变',[`${who}分成记录B1已成功导入`],[`进入${page.name}并查询记录B1`,`查看B1的${action}操作可用性`],`记录B1没有可执行的${action}操作`);
 if(r.规则标识===ids.retry)for(const [field,result]of [['分成备注','分成备注仍为本月结算核对'],['上传文件','上传文件为空'],['错误结果','错误结果为空']])add(`验证${who}分成重新上传时${field}按规则保留或清空`,'失败重选文件的表单状态',[`当前${who}分成上传弹窗已因ID无效失败，分成备注为本月结算核对、文件F2已选择且存在错误结果`],['点击重新上传',`查看${field}`],result);
 }
 if(page.file.endsWith(balance)){
 if(r.规则标识===ids.account)for(const [income,plus,minus,expected]of [[100,20,30,90],[100,0,100,0],[100,0,150,-50]])add(`验证${who}账户分成${income}正修正${plus}负修正${minus}的净余额`,'分成与修正有符号叠加',[`${who}${a}初始余额0 USD；仅有已上传分成入账${income} USD、正向修正${plus} USD、负向修正${minus} USD；金额0 USD表示该方向无修正记录；观察期间无其他变更`],[`进入${page.name}并查询${a}`,'查看账户余额'],`账户余额=${expected} USD`,calc('分成入账+正向修正-负向修正',[['income',income,'已上传分成入账'],['plus',plus,'正向修正合计'],['minus',minus,'负向修正绝对值']],op('-',op('+',v('income'),v('plus')),v('minus')),expected,`仅${who}${a}的已入账分成及修正`));
 if(r.规则标识===ids.total)add(`验证${who}余额汇总仅统计当前筛选结果`,'筛选范围金额汇总',[`当前筛选条件匹配且仅匹配${a}与${b}，两者余额10 USD和20 USD；未匹配的第三个${who}账户余额100 USD；观察期间余额不变`],[`进入${page.name}`,'输入仅匹配前述两个账户的已准备筛选条件','点击查询','查看余额汇总'],'余额汇总=30 USD',calc('匹配账户A余额+匹配账户B余额',[['a',10,'匹配账户A余额'],['b',20,'匹配账户B余额']],op('+',v('a'),v('b')),30,`当前筛选命中的${a}和${b}，不含未命中账户`));
 }
 const proof=extraction.规则.filter(x=>[record,balance].includes(x.页面[0])).flatMap(x=>x.来源);
 return rows.map(row=>currentDesign(r,page,{...row,proof,priority:'P1',priorityReason:'线下分成入账、批次原子性及余额准确性直接涉及资金',type:row.calculation?'逻辑校验':'功能需求',review:`按当前${who}条款“${r.条款}”独立核对。文件数据使用当前模板而不自行命名未确认的导入列；来源明细唯一且账号已存在，观察一次上传的单项结果。失败批次不入账和不生成记录分开观察；文件格式、备注边界与重选状态不合并为一条多结果。余额由已入账原始金额计算，0方向不制造零金额修正记录，负值仅是来源公式的结果。`}));
}
console.log(JSON.stringify(await publishSourceContracts(base+'/admin',author,base+'/author-resumed-finance-imports.mjs')));
