import fs from'node:fs/promises';import{refineContracts}from'./refine-source-contracts.mjs';
const base='work/liveshow-regenerate-261015-001';
const aliases={guild:[
 ['验证入会申请默认选中审核中','验证首次打开入会申请时默认选中审核中状态'],
 ['验证退会申请默认选中审核中','验证首次打开退会申请时默认选中审核中状态'],
 ['验证公会通过入会申请前要求二次确认','验证点击入会申请通过操作时先显示二次确认'],
 ['验证公会确认通过后申请进入平台终审','验证确认通过公会初审后申请自动进入平台审核']
],admin:[
 ['验证编辑已有记录时类型ID只读','验证打开违规类型编辑查看已有对象时，类型 ID保持不可编辑'],
 ['验证编辑已有记录时礼物ID只读','验证打开礼物详情查看已有对象时，礼物 ID保持不可编辑'],
 ['验证编辑已有记录时道具ID只读','验证打开道具详情查看已有对象时，道具 ID保持不可编辑'],
 ['验证编辑已有记录时任务ID只读','验证打开编辑任务查看已有对象时，任务 ID保持不可编辑']
]};
const singleClauses={user:[
 ['BR-EC6D5BB820B74F','验证打开搜索页时不提供热门搜索词区域'],
 ['BR-863ECC19D47E74','验证进入搜索页后焦点自动落在搜索框'],
 ['BR-B874C7DB03BFCF','验证搜索历史按当前账号隔离']
],guild:[
 ['BR-B2CC751FA447E5','验证首次打开入会申请时默认选中审核中状态'],
 ['BR-27DCAD069663F6','验证首次打开退会申请时默认选中审核中状态']
]};
for(const slug of ['user','guild','admin']){
 const data=JSON.parse(await fs.readFile(`${base}/${slug}/independent-source-contracts.json`)),edits=new Map();
 for(const[name,targetName]of aliases[slug]||[]){const source=data.场景契约.find(p=>p.场景===name),target=data.场景契约.find(p=>p.场景===targetName);if(!source||!target)throw Error(name);edits.set(source.场景标识,{target,kind:'alias'});}
 for(const[id,name]of singleClauses[slug]||[]){const target=data.场景契约.find(p=>p.场景===name);if(!target)throw Error(name);for(const p of data.场景契约.filter(p=>p.规则标识.length===1&&p.规则标识[0]===id&&!p.用例契约?.前置条件?.length)){if(JSON.stringify(p.来源)!==JSON.stringify(target.来源))throw Error('来源不同不能直接填充独立契约');edits.set(p.场景标识,{target,kind:'source'});}}
 console.log(await refineContracts(slug,p=>{const edit=edits.get(p.场景标识);if(!edit)return;const{target,kind}=edit;
  if(kind==='source'){const id=p.场景标识;Object.assign(p,structuredClone(target),{场景标识:id});return '回到当前原文逐条确认本来源仅含一个可观察要求：不展示热门词、进入搜索自动聚焦、当前账号历史隔离或首次审核列表默认状态。对应独立执行契约已完整表达同一来源、角色和条件；现在完成原未设计契约并保留其标识及分支，不删除原覆盖点、不把新增用例数量当作覆盖。需要多个输入/状态的其他原契约继续未覆盖。';}
  p.用例契约=structuredClone(target.用例契约);p.优先级=target.优先级;p.优先级依据=target.优先级依据;
  return '逐对核对本任务当前原文：默认状态须首次进入且尚未调整筛选；公会通过的确认与进入平台审核分别是两个检查点；已有对象ID只读与新增ID生成是不同分支。本条与对应现有相同检查点合并，采用已核对的首次进入/目标对象前提，保留来源绑定；不据此宣称新增ID唯一性等其他分支已覆盖。';
 },{includeUnplanned:true}));
}
