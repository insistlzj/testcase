import{publishSourceContracts}from'./source-contract-publisher.mjs';import{fingerprint}from'../../scripts/requirement-traceability.mjs';import{selectPreparation,recordPreparationReview}from'../../scripts/execution-preparation.mjs';
const family='work/liveshow-regenerate-261015-001',script=family+'/author-search-contracts.mjs';
function author(r,page){
 const key=r.页面[0],t=r.条款,items=[];if(!['search.html','search-results.html'].includes(key))return items;
 const add=(point,pre,steps,result,data=[])=>{
  const p={场景标识:`SC-${fingerprint([r.规则标识,point]).slice(0,14).toUpperCase()}`,规则标识:[r.规则标识],来源:r.来源,页面:r.页面,执行角色:'用户',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证账号搜索的${point}`,用例类型:'功能需求',优先级:'P2',优先级依据:'账号检索及本机历史维护，不改变账号权限和资产',计算:null,尚缺内容:[],说明:'只依据当前账号搜索规则设计；账号昵称和ID为本条输入，不照抄原型Mock',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result],备注:data.map(s=>'测试数据：'+s)}};
  selectPreparation(p,pre.map((条件,i)=>({条件,用途:i?'状态隔离':'入口权限',必要性:i?`${point}需要本条指定的账号、历史或设备状态`:'登录用户从首页进入账号搜索',关联步骤:[1]})),{删去条件的影响:`${point}只依赖当前登录身份及本条检索对象或历史；关键词写入步骤，对照记录写入数据，不补入其他页面状态`,优先级判断:p.优先级依据});
  recordPreparationReview(p,`按当前原文“${t}”核对${point}，执行${steps.join('；')}后只观察“${result}”；没有为排序、清空或空值增加无依据的具体提示文案`);items.push(p);
 };
 const begin=['进入首页','点击搜索'];
 if(key==='search.html'){
  if(r.字段==='搜索关键词'&&t.includes('不能为空'))for(const [name,value]of [['空关键词',''],['纯空格关键词','   ']])add(`${name}不能提交`,['用户已登录'],[...begin,value?`输入关键词“${value}”`:'清空搜索关键词','点击搜索','查看当前页面'],'仍停留在搜索页');
  if(t==='进入页面 -> 自动聚焦搜索框')add('打开搜索自动聚焦',['用户已登录'],[...begin,'查看输入焦点'],'输入焦点位于搜索关键词框');
  if(t.includes('不展示热门搜索词'))add('不展示热门搜索',['用户已登录'],[...begin,'查看搜索页内容'],'搜索页不显示热门搜索词区域');
  if(t==='相同关键词移到首位，不重复新增'){
   add('重复搜索移到历史首位',['用户已登录','当前设备本账号已有搜索历史Alpha、Beta'],[...begin,'输入关键词“Beta”','点击搜索','返回搜索页','查看历史首项'],'搜索历史首项为Beta',['Alpha最近使用于同日11:00，Beta最近使用于同日10:00']);
   add('重复搜索不新增历史',['用户已登录','当前设备本账号只有Alpha、Beta两条搜索历史'],[...begin,'输入关键词“Beta”','点击搜索','返回搜索页','查看搜索历史条数'],'搜索历史仍为2条');
  }
  if(t==='超过 10 条时删除最早一条'){
   const pre=['用户已登录','当前设备本账号已有10条不同搜索历史'];
   const data=['历史从新到旧依次为词10、词9、词8、词7、词6、词5、词4、词3、词2、词1'];
   add('第十一条搜索保留十条',pre,[...begin,'输入关键词“词11”','点击搜索','返回搜索页','查看搜索历史条数'],'搜索历史为10条',data);
   add('超限移除最早历史',pre,[...begin,'输入关键词“词11”','点击搜索','返回搜索页','查看搜索历史'],'搜索历史不包含词1',data);
  }
  if(t.includes('点击历史词右侧删除'))add('删除单条不清空其他历史',['用户已登录','当前设备本账号只有Alpha、Beta两条历史'],[...begin,'点击Alpha右侧删除','查看搜索历史'],'搜索历史仅保留Beta');
  if(t.includes('点击清空全部'))add('清空历史显示空状态',['用户已登录','当前设备本账号已有Alpha、Beta历史'],[...begin,'点击清空全部','查看搜索历史区域'],'搜索历史区域显示空状态');
  if(t==='搜索历史仅保存在当前用户侧，不随账号跨设备同步')add('搜索历史不跨设备同步',['用户已在设备B登录同一账号','设备A该账号已搜索Alpha，设备B尚无任何搜索历史'],[...begin,'查看搜索历史'],'设备B不显示Alpha历史');
  if(t.includes('提交关键词或点击历史词'))add('点击历史执行搜索',['用户已登录','当前设备本账号已有Alpha历史'],[...begin,'点击历史词Alpha','查看当前页面'],'进入关键词为Alpha的搜索结果页');
 }
 if(key==='search-results.html'){
  const search=word=>[...begin,`输入关键词“${word}”`,'点击搜索'];
  if(r.字段==='搜索关键词'&&t==='回填来源页关键词')add('来源关键词回填',['用户已登录'],[...search('Alpha'),'查看搜索框'],'搜索框内容为Alpha');
  if(t==='无匹配结果时保留搜索框并展示空状态'){
   add('无匹配结果显示空状态',['用户已登录','没有昵称、ID或房间号匹配NoMatch987的账号'],[...search('NoMatch987'),'查看搜索结果区域'],'搜索结果区域显示空状态');
   add('无匹配仍保留搜索框',['用户已登录','没有账号匹配NoMatch987'],[...search('NoMatch987'),'查看搜索框'],'搜索框仍显示');
  }
  if(r.字段==='房间号'&&t.includes('有主播身份时显示'))add('主播结果显示房间号',['用户已登录','主播Alpha当前房间号为800001'],[...search('Alpha'),'查看Alpha的房间号'],'Alpha的房间号显示800001');
  if(r.字段==='房间号'&&t==='非主播不显示')add('普通用户不显示房间号',['用户已登录','普通用户Alpha没有主播身份'],[...search('Alpha'),'查看Alpha的结果行'],'Alpha的结果行不显示房间号');
  if(t.includes('每个匹配账号展示一条结果'))add('同一账号只显示一次',['用户已登录','账号Alpha同时被昵称和用户ID关键词1001匹配'],[...search('1001'),'查看该账号的结果条数'],'Alpha仅显示一条结果',['目标用户ID1001，昵称1001Alpha；没有其他账号匹配1001']);
  if(t.includes('有主播身份且正在直播时显示'))add('直播中主播显示标记',['用户已登录','主播Alpha当前正在直播'],[...search('Alpha'),'查看Alpha的结果行'],'Alpha显示“直播中”标记');
  if(t.includes('未开播主播及非主播账号均不显示'))for(const identity of ['未开播主播','非主播用户'])add(`${identity}无直播中标记`,['用户已登录',`Alpha是${identity}`],[...search('Alpha'),'查看Alpha的结果行'],'Alpha不显示“直播中”标记');
  if(t.includes('精确匹配、前缀匹配、模糊匹配依次优先'))add('精确前缀模糊顺序',['用户已登录','只存在本组匹配账号'],[...search('Alpha'),'查看结果顺序'],'结果从前到后为Alpha、AlphaBeta、XAlpha',['昵称Alpha(ID3003)、AlphaBeta(ID2002)、XAlpha(ID1001)；ID顺序与匹配优先级相反']);
  if(t==='同级按用户 ID 升序')add('同级匹配按ID升序',['用户已登录','只存在本组前缀匹配账号'],[...search('Alpha'),'查看结果顺序'],'结果从前到后为AlphaOne、AlphaTwo',['AlphaOne的ID1001，AlphaTwo的ID1002，两者均为非主播账号']);
  if(t.includes('点击未开播账号'))for(const [identity,target]of [['未开播主播','主播主页'],['非主播用户','用户主页']])add(`${identity}主页去向`,['用户已登录',`Alpha是${identity}`],[...search('Alpha'),'点击Alpha的结果行','查看当前页面'],`进入Alpha的${target}`);
 }
 return items;
}
console.log(JSON.stringify(await publishSourceContracts(family+'/user',author,script)));
