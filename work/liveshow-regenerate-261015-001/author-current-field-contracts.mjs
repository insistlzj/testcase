import{publishSourceContracts}from'./source-contract-publisher.mjs';import{currentDesign}from'./reviewed-current-design.mjs';
const family='work/liveshow-regenerate-261015-001',script=family+'/author-current-field-contracts.mjs';
const enumValues=new Set(['正常','封禁','待审核','已通过','已驳回','已失效','直播中','已结束','待处理','人工复审中','已忽略','已处置','已处理','系统预置','自定义','启用','停用','禁用','上架','下架','未生效','上架中','已下架','首充','活动','常规','充值成功','退款中','已退款','普通礼物','定制礼物','幸运礼物','门票','收益分成','分成修正']);
function author(r,page){
 const f=r.字段,t=r.条款,items=[];if(!f)return items;
 const add=(point,pre,steps,result,data=[])=>items.push(currentDesign(r,page,{point,pre,steps,result,data,priority:'P2',priorityReason:'核对当前记录字段的展示或只读约束，不改变业务状态',type:'功能需求',review:`当前原文“${t}”明确本字段约束。${point}只验证${f}，前提仅建立执行角色和已保存目标对象；枚举呈现不冒充状态转换测试，只读检查不预先执行编辑或保存。`}));
 const actor=`${r.角色}已登录`;
 const values=t.replace(/^(?:仅|当前)/u,'').split(/[、或]/u);
 if(/状态|类型|分类|结果|属性/u.test(f)&&values.length>1&&values.every(x=>enumValues.has(x))&&!page.file.includes('/views/')){
  for(const value of values)add(`${f}呈现${value}`,[actor,`本页目标记录R1的${f}为${value}`],[`进入${page.name}`,`查看R1的${f}`],`R1的${f}显示${value}`);
 }
 if(t.includes('只读')&&!/已结束只读/u.test(t)){
  const identified=t.includes('识别')?'目标申请表已完成证件识别回填':t.includes('当前有效公会关系')?'当前账号存在有效公会关系':'当前目标对象已存在并可查看';
  add(`${f}不可编辑`,[actor,identified],[`进入${page.name}`,`查看${f}是否可编辑`],`${f}不可编辑`);
 }
 return items;
}
for(const slug of ['user','guild','admin'])console.log(JSON.stringify({端:slug,...await publishSourceContracts(family+'/'+slug,author,script)}));
