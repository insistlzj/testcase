import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fingerprint} from '../../../scripts/requirement-traceability.mjs';
const root=path.resolve(import.meta.dirname,'../../..'),task=path.dirname(import.meta.dirname);
const read=async f=>JSON.parse(await fs.readFile(path.join(task,f),'utf8'));
const atoms=await read('current-annotation-atoms.json'),decisions=await read('basis/review-decisions.json');
const directory=await read('current-page-directory.json'),controls=await read('current-page-controls.json');
const names={'用户App':'01-用户主播App-项目需求清单.md','公会App':'02-公会App-项目需求清单.md','管理后台':'03-管理后台-项目需求清单.md'};
const replacements={
 'SRC-859c5438ae92836d':'邀请奖励卡片展示每成功邀请一位好友可获得的金币奖励；奖励金额采用固定值还是后台配置待确认Q-004。',
 'SRC-3eee395aa8b89269':'每成功邀请一位好友可获得金币奖励；具体金额采用固定10金币还是后台配置待确认Q-004。',
 'SRC-8edde08dadba18e0':'累计邀请金币按成功邀请人数及适用的单次奖励计算；单次奖励口径待确认Q-004，不先采用固定10金币计算正式预期。',
 'SRC-a98c7872ce39a0f0':'可取消截止时间为注销申请提交时间加七日；展示格式待确认Q-008，不影响七日截止规则。',
 'SRC-4f432ff25427f080':'公会分成上传确认后生成锁定记录；确认前是否有公会数、总额及明细预览步骤待确认Q-005。',
 'SRC-13747281f46fa9e7':'通过退会申请前需要二次确认。当前原型未实现确认视图，属于实现缺口，不能取消确认要求。',
 'SRC-5431281bea48c4f4':'主播列表收益及汇总人数需随所选日期重新计算。当前原型未完整联动，不能使用固定示例作为正式预期。',
 'SRC-249f40923889081e':'开播人数需按所选主播及日期范围计算；原型固定值20仅为示例。',
 'SRC-629a0f1717297877':'最终直播权限由开启变为关闭时，立即结束当前场次；历史消息、消费、处置和收益记录保留。平台锁定开启时公会设置不改变最终权限；解除锁定后再按保留的公会设置计算。',
};
// These edits preserve the independent, confirmed clauses in the same source item.
const rankEdits={
 'SRC-2dda033a20f89871':'收礼值按周期内成功收到的礼物价值统计；幸运礼物按礼物价值计算，返奖不冲减。运营虚拟赠礼具体计榜范围待确认Q-001。',
 'SRC-fc5e1fb4082c1a98':'主播榜按收礼主播汇总；运营账号及虚拟赠礼是否纳入具体榜单待确认Q-001。',
 'SRC-22a07b71d6aecf9e':'普通用户属于贡献榜统计对象；运营账号是否进入此榜待确认Q-001。',
 'SRC-66e0fe389af97c1a':'普通用户贡献值为周期内成功送出的各礼物单价乘数量之和；幸运礼物返奖不冲减贡献。运营账号及虚拟赠礼计榜范围待确认Q-001。',
 'SRC-62b9f0287e8562f5':'贡献榜按送礼用户汇总；运营账号及虚拟金币计榜范围待确认Q-001。',
 'SRC-a4a990aaba9c34ed':'普通用户本场贡献为当前场次内成功送出的各礼物单价乘数量之和；幸运礼物返奖不冲减贡献。运营账号贡献及计榜范围待确认Q-001。',
 'SRC-aab0394942abbb25':'普通用户本场贡献为当前场次内成功送出的各礼物单价乘数量之和；幸运礼物返奖不冲减贡献。运营账号贡献及计榜范围待确认Q-001。',
 'SRC-025a5678c38725b7':'排序所需等级缺失时按0级处理。账号注销后保留历史贡献，名称显示“账号已注销”，不能进入主页。运营账号贡献及计榜范围待确认Q-001。',
 'SRC-086e916ebf435ca5':'排序所需等级缺失时按0级处理。账号注销后保留历史贡献，名称显示“账号已注销”，不能进入主页。运营账号贡献及计榜范围待确认Q-001。',
 'SRC-3af2bfd016aa6670':'粉丝贡献值为当前用户在所选周期向该主播成功赠送礼物的价值之和；幸运礼物返奖不冲减。粉丝榜只含有效团籍成员，运营账号不能入团。不得据此泛化其他榜单的运营账号范围，见Q-001。',
 'SRC-315fe79ab8e66eeb':'粉丝榜只展示当前有效团籍成员；运营账号不能加入粉丝团。本周、本月和累计贡献不按入团时间截断，退团后不展示，重新入团后恢复对应周期历史贡献；粉丝等级与亲密度仍按退团重置规则。',
 'SRC-f67af203355d76bd':'运营账号可以进入在线观众列表；虚拟赠礼可以产生公屏消息和礼物效果，不计入主播收益或分成。运营账号贡献及具体计榜范围待确认Q-001。',
 'SRC-8a03281a39868c15':'在线观众列表只展示当前场次仍在线的观众，进入和离开后实时更新，包含运营账号。运营账号进入排行及重点观众的范围待确认Q-001。',
 'SRC-f962dfa52fa480a4':'粉丝等级或财富等级缺失时按0级排序，排名按完整排序结果连续编号。运营账号具体计榜范围待确认Q-001。',
 'SRC-c9cfb5c9cd102907':'普通用户本场贡献榜按当前场次累计，离开直播间后仍保留本场贡献值和排名。运营账号范围待确认Q-001。',
 'SRC-0e86a476b42cd745':'失败或撤销赠送不计入本场贡献；运营账号贡献及具体计榜范围待确认Q-001。',
 'SRC-2578644e598647bd':'在线观众列表只统计当前在线用户，包含运营账号，离线后从在线列表移除。普通用户离线后仍保留本场贡献榜记录。运营账号贡献及重点在线观众范围待确认Q-001。',
 'SRC-fa31c1b4ff579489':'运营账号可进入在线观众列表；虚拟金币仅可赠送普通和定制礼物，不计入主播收益或分成，不能赠送幸运礼物，不能购买装扮、门票或用于其他消费。具体计榜范围待确认Q-001。',
 'SRC-cffbe84c60b9d9e0':'运营账号虚拟金币仅可赠送普通和定制礼物，不能赠送幸运礼物或购买装扮、门票及其他消费；可发送消息，不能加入粉丝团；可进入在线观众列表。虚拟赠礼不计入主播收益或公会分成，具体计榜范围待确认Q-001。',
 'SRC-59ad1a4e7f060aaa':'运营虚拟赠礼不计入真实消费、主播收益或分成，可以产生公屏消息和礼物效果；幸运礼物示例无效，不能作为可赠送依据。具体计榜范围待确认Q-001。',
};
Object.assign(replacements,rankEdits,decisions.替换);
const pending={
 'SRC-bf9cdcdc206d898a':['Q-003'],
 'SRC-51f8f2acf334e931':['Q-009','Q-010'],
 'SRC-b35f81addf087079':['Q-011','Q-012','Q-013'],
 'SRC-75553233f16f5f6d':['Q-014','Q-015','Q-016'],
 'SRC-8beb1b55bf4d0340':['Q-017'],
 'SRC-4fd4e2f6e26d642f':['Q-018','Q-019'],
 'SRC-4ba27c22a4a47974':['Q-020','Q-021'],
};
const questions=[...decisions.风险,...[
 ['Q-009','等级勋章在用户端具体展示在哪里？','当前等级配置批注未指定展示位置；装扮已有展示位置不能直接证明等级勋章同样适用。'],
 ['Q-010','等级勋章是否自动替换，是否可手动佩戴？','等级配置明确需与装扮规则确认；不能把购买勋章的佩戴规则套用等级勋章。'],
 ['Q-011','等级整组保存失败是否全部回滚并保留输入？','保存边界仅提出建议，未确认服务端原子性。'],
 ['Q-012','等级重复保存请求如何判重？','保存边界只建议重复提交不新增档位，未确认为规则。'],
 ['Q-013','等级多人同时编辑如何检测并处理冲突？','当前批注只建议提示配置已变更，未确定覆盖与拒绝策略。'],
 ['Q-014','四类等级对各礼物类型的贡献计入口径如何补全？','主播等级按分成前收益已明确；财富、粉丝及团等级的幸运礼物口径仍在待确认章节，不能统一套用。'],
 ['Q-015','粉丝团累计收礼按哪些成员和团籍时段归属？','现有粉丝个人贡献榜不按入团时间截断，不能证明团等级也采用同一归属。'],
 ['Q-016','等级门槛和累计值允许的小数精度与最大值是多少？','已明确递增和1级为0，未明确精度与最大值。'],
 ['Q-017','统计数据延迟时，等级应在什么时点更新？','配置修改立即重算已明确；异步统计到账刷新时点未定义。'],
 ['Q-018','修改等级勋章图片后客户端何时刷新？','后台可替换图片，客户端缓存和刷新时机未明确。'],
 ['Q-019','等级重算后历史记录展示旧等级还是当前等级？','立即重算当前等级不等于改写历史展示。'],
 ['Q-020','等级勋章图片允许哪些格式、大小和尺寸？','可读取图片预览和损坏文件拒绝已明确，规格仍待确认。'],
 ['Q-021','等级勋章图片不可用时客户端显示什么？','当前来源只提出问题，无默认图或隐藏约定。'],
 ['Q-022','已上线任务修改统计周期或连续天数门槛后，存量进度和未领奖励如何处理？','当前任务批注说明周期归零、领取和停用处理，未定义配置修改对已有任务实例的生效边界。'],
 ['Q-023','后台账号密码上限采用20位还是32位？','批注明确8–20位，页面字段maxlength与提示仍为32；这是字段约束冲突，非Mock默认值。'],
 ['Q-024','后台赠送数量配置是否应删除默认数量字段？','批注明确客户端默认固定×1且后台不配置默认，页面仍有默认数量输入；数量字段结构与批注冲突。'],
 ['Q-025','主播认证是否存在必须年满18岁的额外门槛？','host-center-pending页面仍有未满18岁拦截；当前概要及入会认证批注主要规定KTP/SIM、入会初审和平台终审，不能单凭旧认证表单实现确认为业务门槛。'],
 ['Q-026','直播礼物播报的排队上限、同礼物合并时间和丢弃策略采用什么标准？','common.js存在普通礼物等待6条、2秒合并/展示及幸运播报排队10条等实现；批注仅明确两条普通/定制播报区域，代码数值未被确认为产品约束。'],
].map(([编号,问题,依据])=>({编号,范围:编号==='Q-022'?'用户App任务、管理后台任务配置':编号==='Q-023'?'管理后台账号':编号==='Q-024'?'管理后台赠送数量配置':编号==='Q-025'?'用户App主播认证、公会App入会审核、管理后台认证审核':编号==='Q-026'?'用户App直播':'用户App等级、管理后台等级配置',问题,依据,状态:'待确认'}))];
const sourceIndex=[];
for(const [end,name] of Object.entries(names)){
 const relative='liveshow-proto/context/'+name;
 const lines=[`# ${end}当前需求清单`,'',
 '本清单依据当前系统概要、原型和结构化批注重建。系统概要优先；当前页面只证明入口和交互，不把Mock值及演示状态当作正式业务。',
 '共同业务规则以本目录《系统概要 .md》为准。下文保留页面、同页视图、字段、条件和结果；明确冲突先按概要修正，业务决定缺失单独标识。',
 '“入口证据”只描述原型存在的控件，不单独定义权限、计算或成功结果。视觉样式和原型工具操作不生成业务用例。',''];
 let pageKey='';
 for(const atom of atoms.filter(a=>a.端===end)){
  if(atom.页面!==pageKey){
   pageKey=atom.页面;
   lines.push(`## ${atom.页面名称} / ${pageKey}`,`模块：${atom.模块||'未登记独立菜单（Q-006）'}；页面：${atom.页面路径||'当前查看器未登记'}。`,'');
   if(!pageKey.startsWith('views/')&&atom.页面路径){
    const cs=controls[atom.页面路径]||[];
    const labels=[...new Set(cs.filter(c=>c.name&&!c.name.includes('${')&&c.name.length<85).map(c=>c.name.replace(/\s+/g,' ').trim()))];
    lines.push('入口证据：'+(labels.length?labels.join('；'):'页面内容由关联共享脚本渲染，实际功能及入口以下方批注为准。'),'');
   }
  }
  const body=replacements[atom.标识]||atom.原文;
  const qs=pending[atom.标识]||[];
  const label=qs.length?'待确认 '+qs.join('、'):!atom.模块?'入口范围待确认 Q-006':decisions.实现说明.includes(atom.标识)?'实现说明（不定义业务结果）':'当前需求';
  const line=`- [${atom.标识}] [${label}] ${body}`;
  lines.push(line,`  来源：${atom.来源路径} → ${atom.页面} → ${atom.章节||'正文'}。`);
  if(replacements[atom.标识]) lines.push(`  采用依据：${decisions.替换依据[atom.标识]||'系统概要优先；保留本条确定分支，隔离具体计榜范围或原型实现偏差。'}`);
  sourceIndex.push({...atom,目标路径:relative,目标原文:line,采用文本:body,待确认问题:qs,已修正:!!replacements[atom.标识]});
 }
 lines.push('','## 跨页面公共要求',
  '- [COMMON-LANG] 用户App、公会App均提供中文、英语、马来西亚语、印尼语；管理后台本期中文。采用系统概要，替代项目说明及原型说明中三语旧描述。',
  '- [COMMON-DATE] 用户App、公会App的日期时间统一dd/mm/yyyy HH.mm，纯日期不附加时间；后台沿用其页面规定日期展示。注销冷静期截止时间格式存在单独冲突Q-008。',
  ...(end==='管理后台'?[
   '- [COMMON-ADMIN-DATE] 管理后台日期使用不补零的日/月/年，时间使用点号，例如8/12/2026 14.30表示2026年12月8日14时30分。',
   '- [COMMON-ADMIN-DECIMAL] 管理后台小数输入使用逗号作为分隔符，例如10,4。',
   '- [COMMON-ADMIN-FIELD] 缺少明确字段名的值在鼠标移入时显示“字段名：值”；后台展示默认不脱敏，明确要求脱敏的字段例外。',
  ]:[]),
  '- [COMMON-GRAY] APP上架审核期功能灰度仅隐藏端内入口，不改变后台功能及礼物配置，不在单个礼物上设置端内灰度状态。',
  '  来源：context/系统概要 .md；prototype/Luma Live-原型说明.md。',
  '','## 当前风险与需求缺口','风险只记录待决策内容，不提供正式预期。');
 for(const q of questions.filter(q=>q.范围.includes(end)||q.编号==='Q-001'&&end==='公会App'))lines.push(`- [${q.编号}] ${q.问题} 依据：${q.依据}`);
 const file=path.join(root,relative),before=await fs.readFile(file,'utf8');
 const backup=path.join(import.meta.dirname,'before-'+name);
 try{await fs.writeFile(backup,before,{flag:'wx'});}catch(e){if(e.code!=='EEXIST')throw e;}
 const after=lines.join('\n')+'\n';
 await fs.writeFile(file,after);
 console.log(JSON.stringify({路径:relative,修改前:fingerprint(before),修改后:fingerprint(after),条款:sourceIndex.filter(x=>x.端===end).length}));
}
assert.equal(sourceIndex.length,atoms.length);
await fs.writeFile(path.join(import.meta.dirname,'synchronized-atoms.json'),JSON.stringify(sourceIndex,null,2)+'\n');
await fs.writeFile(path.join(import.meta.dirname,'current-questions.json'),JSON.stringify(questions,null,2)+'\n');
assert.equal(new Set(questions.map(q=>q.编号)).size,questions.length);
