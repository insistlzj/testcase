import fs from'node:fs/promises';const d='work/liveshow-user-live-261016-001/user',doc=JSON.parse(await fs.readFile(d+'/semantic-scenario-specifications.json','utf8'));
const inplace=new Set(['赠礼结果未知时重试不重复扣币','幸运赠礼原操作恢复不重复返奖','开奖中途配置变化不改写本笔奖档','充值成功后不自动重复赠送原礼物','关闭快捷充值保留原礼物选择','取消快捷支付不增加金币余额','充值到账先抵扣负金币余额','已选数量失效后提交要求重选','礼物下架后旧面板不能提交赠送','失效数量不会自动改为单份赠送','定制礼物到期后旧面板不能赠送','当前场次禁言阻止提交公屏评论','禁言期间仍能打开赠礼入口','同场退出再进复用密码验证']);
for(const s of doc.场景){
 if(inplace.has(s.title))s.inPlace=true;
 if(s.title==='房管重新关注后不自动恢复授权'&&!s.conditions.some(x=>x[0].includes('主播')))s.conditions.unshift(['执行账号为该主播','入口权限','需要主播视角查看当前房管授权']);
 if(s.title==='后台改价不改写已创建门票场次')s.conditions[0][0]='主播当前门票场次已创建，后台随后改价';
 if(s.title==='充值到账先抵扣负金币余额'){s.conditions[0][0]='观众真实金币余额为-100且已打开快捷充值';s.steps=s.steps.filter(x=>x!=='打开快捷充值');}
}
await fs.writeFile(d+'/semantic-scenario-specifications.json',JSON.stringify(doc,null,2)+'\n');console.log({场景:doc.场景.length,优先级:doc.场景.reduce((a,s)=>(a[s.priority]=(a[s.priority]||0)+1,a),{})});
