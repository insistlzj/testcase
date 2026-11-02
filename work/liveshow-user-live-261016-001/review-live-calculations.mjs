import fs from'node:fs/promises';const file='work/liveshow-user-live-261016-001/user/semantic-scenario-specifications.json',doc=JSON.parse(await fs.readFile(file,'utf8'));
const variable=(n,v,u)=>({名称:n,业务含义:n,单位:u,数值:v}),ref=n=>({变量:n}),op=(运算,...参数)=>({运算,参数});
function set(s,vars,formula,expression,value,label,unit='金币'){s.calculation={公式:formula,数据范围:'本条前置条件限定的当前账号、场次或统计时间范围，排除范围外数据',结果单位:unit,变量:vars,表达式:expression,最终值:value,证据:[0]};s.result=label+'显示'+formula+'='+value+unit;s.data=[...s.data.filter(t=>!t.startsWith('独立复算：')&&!t.startsWith('测试数据：独立复算：')),'测试数据：独立复算：'+vars.map(v=>v.业务含义+'='+v.数值+v.单位).join('；')+'；'+formula+'='+value+unit];}
for(const s of doc.场景){
 const p=s.point;
 if(p==='普通赠礼扣费')set(s,[variable('消费前余额',100,'金币'),variable('礼物单价',10,'金币/件'),variable('赠送数量',2,'件')],'100-10*2',op('-',ref('消费前余额'),op('*',ref('礼物单价'),ref('赠送数量'))),80,'真实金币余额');
 if(['连续赠送独立消费','独立消费与原请求重试区分'].includes(p))set(s,[variable('消费前余额',100,'金币'),variable('单次赠送价值',10,'金币'),variable('独立消费次数',2,'次')],'100-10*2',op('-',ref('消费前余额'),op('*',ref('单次赠送价值'),ref('独立消费次数'))),80,'真实金币余额');
 if(p==='负余额充值抵扣')set(s,[variable('充值前余额',-100,'金币'),variable('本次到账',200,'金币')],'-100+200',op('+',ref('充值前余额'),ref('本次到账')),100,'真实金币余额');
 if(p==='快捷充值到账余额')set(s,[variable('充值前余额',100,'金币'),variable('本次到账',200,'金币')],'100+200',op('+',ref('充值前余额'),ref('本次到账')),300,'真实金币余额');
 if(p==='单场幸运收益口径')set(s,[variable('送出价值',100,'金币'),variable('主播收益比例',0.01,'比例')],'100*0.01',op('*',ref('送出价值'),ref('主播收益比例')),1,'主播收益');
 if(['粉丝净增长符号','月粉丝净增长'].includes(p))set(s,[variable('新增关注人数',2,'人'),variable('取关人数',5,'人')],'2-5',op('-',ref('新增关注人数'),ref('取关人数')),-3,'净新增粉丝','人');
 if(p==='统计礼物件数')set(s,[variable('第一笔成功数量',2,'件'),variable('第二笔成功数量',3,'件')],'2+3',op('+',ref('第一笔成功数量'),ref('第二笔成功数量')),5,'礼物数量','件');
 if(p==='月观众人次累计重入')set(s,[variable('观众甲成功进入人次',2,'人次'),variable('观众乙成功进入人次',1,'人次')],'2+1',op('+',ref('观众甲成功进入人次'),ref('观众乙成功进入人次')),3,'本月观众人次','人次');
 const reward=p.match(/^幸运返奖(\d+)金币入账$/u);if(reward){const n=Number(reward[1]);set(s,[variable('消费前余额',100,'金币'),variable('送出价值',10,'金币'),variable('本次合法返奖',n,'金币')],'100-10+'+n,op('+',op('-',ref('消费前余额'),ref('送出价值')),ref('本次合法返奖')),90+n,'真实金币余额');}
}
await fs.writeFile(file,JSON.stringify(doc,null,2)+'\n');console.log('已补独立复算',doc.场景.filter(x=>x.calculation).length);
