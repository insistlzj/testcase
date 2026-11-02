// Only explicit, reviewed maps are accepted; this helper does not infer business roles.
export function replaceBusinessLabels(text, mapping) {
  const escape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const entries=Object.entries(mapping).sort((a,b)=>b[0].length-a[0].length);
  const protectedParts=[];
  text=text.replace(/(?:work|outputs|liveshow-proto)\/[^\s；，。]*|[A-Za-z0-9_-]+\.(?:png|jpg|jpeg|mp4|json|csv|md|py)\b/g,s=>`\uE000${protectedParts.push(s)-1}\uE001`);
  for(const [code,{名称,原指代=[]}] of entries){
    for(const prior of 原指代)text=text.replaceAll(prior+'（数据别名：'+code+'）',名称);
    // Definitions already carry the noun, so retain their qualifiers, replacing the suffix only.
    text=text.replace(new RegExp(`(?:第[一二三四五六七八九十\\d]+[个位条笔场枚名]?|该)?(?:普通用户|用户账号|主播账号|目标主播账号|目标用户账号|后台账号|公会长账号|公会长|运营账号|普通观察者|观察用户|账号|用户|观众|主播|公会|粉丝团会话|粉丝群|群会话|入会申请|退会申请|申请|送礼记录|送礼尝试|发放记录|收益记录|金币流水|流水|评论|通知|消息|头像框|聊天气泡|勋章|礼物|道具|套餐|门票档位|档位|角色|配置规则|规则|记录|直播场次|场次|验证码|文本样本|文字|文本|图片|文件|当前关注对象|已取消关注对象|有效好友|已解除好友关系的账号|好友申请处理中的账号|仅关注的账号|当前粉丝|已取消关注者|私信对象|聊天对象|成员)?（数据别名：${escape(code)}）`,'gu'),名称);
    for(const prior of 原指代.filter(x=>x!==名称).sort((a,b)=>b.length-a.length))text=text.replaceAll(prior,名称);
    const noun=名称.replace(/\d+$/u,'');
    text=text.replace(new RegExp(`(?<![A-Za-z0-9_./-])${escape(code)}(?![A-Za-z0-9_./-])`,'gu'),(s,offset,whole)=>whole.slice(0,offset).endsWith(noun)?名称.slice(noun.length):名称);
  }
  return text.replace(/\uE000(\d+)\uE001/g,(_,i)=>protectedParts[+i]);
}
