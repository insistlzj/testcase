import fs from 'node:fs/promises';
const r='work/liveshow-regenerate-261015-001/business-label-repair-261016';
for(let end of ['user','guild','admin']){
 let src=JSON.parse(await fs.readFile(r+'/'+end+'/independent-source-contracts.json')),draft=JSON.parse(await fs.readFile(r+'/'+end+'/draft.json')),by=new Map(draft.map(d=>[d.场景标识,d]));
 for(let p of src.场景契约.filter(p=>p.用例契约&&!p.尚缺内容?.length)){
  let page=p.页面[0],text=Object.values(p.用例契约).flat().join('；'),d=by.get(p.场景标识)||{场景标识:p.场景标识,页面:page,映射:{},词组:{}};
  const add=(c,name)=>{if(new RegExp(`(?<![A-Za-z0-9_./-])${c}(?![A-Za-z0-9_./-])`,'u').test(text))d.映射[c]={类型:name,名称:name,原指代:d.映射[c]?.原指代||[],依据:'逐本条对象定义和实际页面复核，仅改指代；实际数据与约束保持'};};
  for(let[c,m]of Object.entries(d.映射)){
   let old=p.数据别名复核?.映射?.[c];
   if(old?.对象描述){m.类型=old.对象描述;m.名称=old.对象描述;m.原指代=[old.后续指代];}
   if(end==='guild'&&/^L\d+$/.test(c)&&!page.includes('leave-review')&&page!=='guild-profile.html')add(c,'公会长');
   if(end==='user'&&/^D\d+$/.test(c)&&['live-records.html','live-data.html'].includes(page))add(c,'日期'+c.slice(1));
   if(end==='user'&&/^M\d+$/.test(c)&&page==='views/live-data/month.html')add(c,'月份'+c.slice(1));
   if(end==='guild'&&/^M\d+$/.test(c)&&page==='guild-host-summary.html')add(c,'直播时长'+c.slice(1));
   if(end==='user'&&/^L\d+$/.test(c)&&page==='guild-application-records.html')add(c,'退会申请');
   if(end==='user'&&/^N\d+$/.test(c)&&page==='guild-management.html')add(c,'已记录公会名称');
   if(end==='admin'&&/^I\d+$/.test(c)&&page==='admin-recharge-package-detail.html')add(c,'商店商品'+c.slice(1));
   if(end==='admin'&&/^P\d+$/.test(c)&&page.includes('admin-placement'))add(c,'展位配置'+c.slice(1));
   if(end==='admin'&&/^P\d+$/.test(c)&&page.includes('admin-prop'))add(c,(text.includes('三个勋章')?'勋章':'道具')+(text.match(/P[123]/g)?.length>1?c.slice(1):''));
   if(end==='admin'&&/^S\d+$/.test(c)&&page==='admin-recharge-package.html')add(c,'已记录套餐ID'+c.slice(1));
  }
  if(page==='host-center-pending.html'||page==='guild-join-review-detail.html')for(let[c,n]of Object.entries({TS:'申请提交时间',TG:'公会审核完成时间',TP:'平台审核完成时间',TR:'本次驳回时间',TI:'申请失效时间'}))add(c,n);
  if(page==='profile.html')add('B','关闭前金币余额');
  if(page==='guild-host-detail.html')for(let[c,n]of Object.entries({A:'申请记录1',B:'申请记录2',C:'申请记录3'}))add(c,n);
  if(page==='admin-prop-list.html')for(let[c,n]of Object.entries({M:'勋章',B:'聊天气泡',A:'头像框'}))add(c,n);
  if(page==='admin-prop-detail.html'||page.includes('admin-placement'))add('D','基准日期');
  if(page.startsWith('admin-recharge-package'))for(let[c,n]of Object.entries({V:'已记录商店价格',T:'实际保存时间',R:'已记录销售地区',A:'原封面'}))add(c,n);
  // A/B/C in these pages are images; typed phrases were converted before account aliases.
  if(page==='guild-host-detail.html')for(let[c,n]of Object.entries({A:'图片1',B:'图片2',C:'图片3'}))if(text.includes('图片'+c))d.词组['图片'+c]=n;
  if(Object.keys(d.映射).length||Object.keys(d.词组).length){if(!by.has(d.场景标识)){draft.push(d);by.set(d.场景标识,d);} }
 }
 await fs.writeFile(r+'/'+end+'/draft.json',JSON.stringify(draft,null,2)+'\n');
}
