// These reductions are scoped to reviewed current designs, not a keyword-based
// inference of business rules. Unmatched fixtures and discriminating data stay.
export const normalizeSessionOwner = text => text.replace(/(?:H2的)*S2另有100金币消费/gu, 'H2的S2另有100金币消费');

export function refinePreconditions(plan) {
  const c = plan.用例契约;
  if (!c || plan.尚缺内容?.length) return plan;
  const point = plan.验证子项 || '', page = plan.页面?.[0] || plan.入口?.split('/').at(-1);
  const before = JSON.stringify(c), notes = new Set(plan.环境准备 || []), reasons = [];
  let pre = [...c.前置条件];
  pre = pre.filter(s => {
    if (s.startsWith('本轮图片素材实际位置：') || s.startsWith('证件位置素材仅用于')) {
      notes.add('环境准备：图片素材位置与证件测试材料适用限制见《测试准备说明》');
      reasons.push('素材目录及通用材料说明集中到现有执行准备文档');
      return false;
    }
    if (s === '外部配合角色、所在端、共同业务对象和来源已逐项登记；本条执行账号只执行自己的步骤') {
      reasons.push('删除过程记录声明，实际外部动作与执行角色仍保留');
      return false;
    }
    return true;
  }).map(s => {
    if (/；素材实际位于\/Users\/[^；]+；这些测试素材只保证可准备，不证明真实身份已获平台审核/u.test(s)) {
      s=s.replace(/；素材实际位于\/Users\/[^；]+；这些测试素材只保证可准备，不证明真实身份已获平台审核/u, '');
      notes.add('环境准备：图片素材位置与证件测试材料适用限制见《测试准备说明》');
      reasons.push('材料名称保留，本机位置和审核适用限制移入执行准备说明');
    }
    return /(?:H2的){2,}S2另有100金币消费/u.test(s) ? normalizeSessionOwner(s) : s;
  });
  const replace = (next, reason) => { pre = next; reasons.push(reason); };

  if (page === 'guild-application-form.html') {
    if (/^(?:入会表申请公会采用选择结果|入会选择SIM取消KTP选中|入会重新选择KTP取消SIM选中)$/u.test(point)) {
      replace(pre.slice(0, 1), '公会名称与证件单选状态不依赖已填写资料和上传材料');
    }
    if (/^入会(KTP|SIM)正反图片完成可提交$/u.test(point)) {
      const type = point.match(/^入会(KTP|SIM)/u)[1], prefix = type.toLowerCase();
      replace([pre[0], `已准备有效测试手机号+6281234567890、本人照片本人甲.png，以及${type}正反面素材${prefix}正甲.png、${prefix}反甲.png`],
        '提交按钮用例仅准备本条实际选择的证件类型；姓名和上传动作仍由步骤执行');
    }
  }

  if (page === 'guild-operation-account-compose.html' && pre.some(s => s.startsWith('当前新账号月额度'))
      && pre.includes('初始发放数量已填0金币') && !/额度|发放/u.test(point)) {
    replace(pre.filter(s => !s.startsWith('当前新账号月额度')),
      '初始发放为零的账号字段校验不依赖具体的非零月额度数据，保留其他字段合法状态');
  }

  if (page === 'admin-level-config.html' && pre[0]?.includes('四类等级Tab各自均已保存1、2、3级')) {
    const types = ['主播等级', '财富等级', '粉丝团等级', '粉丝等级'];
    const selected = types.filter(type => JSON.stringify([point, c.操作步骤, c.预期结果]).includes(type));
    const scope = selected.length ? selected.join('、') : '本条操作的等级Tab';
    const image = /图片|JPG|截图|\.jpg|\.txt/u.test(JSON.stringify([point, c.操作步骤, c.预期结果]));
    replace([
      `平台管理员A1已登录并具有运营配置权限；${scope}均已保存1、2、3级，金币门槛依次为0、100、200；没有并发配置变更`,
      ...(image ? ['上述等级原图均为有效截图甲.jpg；截图乙.jpg为内容不同的有效JPG，尚未用于原配置'] : []),
    ], '只保留本条操作及对照Tab；非图片验证点不准备替换图片');
  }

  if (page === 'admin-operation-account-detail.html' && /^后台运营详情(?:头像|名称|登录账号|所属公会)采用所属账号资料$/u.test(point)
      && pre[0]?.includes('O1(ID5001)')) {
    replace([pre[0]], '运营账号资料字段不依赖发放及消费流水');
  }

  if (page === 'guild-live-gift-detail.html' && pre.length >= 5 && pre[0]?.includes('固定房间号8001与场次ID9101不同')) {
    const identity = pre[0], session = pre[1], visits = pre[2], gifts = pre[3], exclusions = pre[4];
    if (/^公会场次(?:标识不采用固定房间号|开始时间只采用S1|累计时长不混S2)$/u.test(point)) {
      replace([identity, session], '场次标识及时间字段只需所选场次和另一场次对照，不需送礼与访问事件');
    } else if (/^公会送礼详情/u.test(point)) {
      replace([identity, gifts], '所选送礼记录的字段验证保留记录和归属，不携带观众统计及无关排除样本');
    } else if (/^公会场次观众只计/u.test(point)) {
      replace([identity, visits], '观众去重只需访问事件与运营账号对照，不需礼物流水');
    } else if (/^公会场次(?:送礼观众|礼物数|礼物收益|送礼列表)/u.test(point)) {
      replace([identity, gifts, exclusions], '送礼统计保留真实成功、失败、虚拟及其他场次对照，不需额外访问次数');
    }
  }

  if (page === 'guild-home.html' && point === '首页当日收益不采用十一日历史总额'
      && pre[0]?.includes('2026年10月14日15:00') && pre.some(s => s.includes('H1的S1(ID7001)'))) {
    replace([
      '公会长C1(ID4001)已登录并有启用公会G1(ID3001)的经营数据查看权限；业务时钟为2026年10月14日15:00，统一使用平台业务时区',
      'H1(ID2001)在G1有效关系内于10月11日完成S1(ID7001)，成功普通礼物收益100金币；10月14日G1没有主播收益，统计已同步且无并发收入',
    ], '今日零收益与历史收益隔离只需一条历史非零对照，其他月份、转会、分成及多主播样本无关');
  }

  if (page === 'profile-edit.html' && pre[1]?.startsWith('U1原昵称Alpha2001、签名原签名')) {
    const field = ['昵称', '签名', '地区', '性别', '生日'].find(f => point.startsWith('本人' + f));
    if (field && !/保留|不合规|网络异常|加载|合规/u.test(point)) {
      const old = {昵称:'Alpha2001', 签名:'原签名', 地区:'Jakarta', 性别:'男', 生日:'1990年1月2日'};
      const initial = `U1原${field}为${old[field]}，其他资料保持不变；保存服务正常${field === '昵称' ? '，昵称合规校验通过' : ''}`;
      replace([pre[0], initial, ...pre.slice(2)], '单字段边界保存不需要列出其他字段的具体旧值；失败保留及跨身份场景不套用此精简');
    }
  }

  if (page === 'my-decoration.html' && /^(.+?)足额购买弹窗/u.test(point)
      && pre[1]?.startsWith('当前P1头像框甲、P2聊天气泡乙、P3勋章丙')) {
    const type = point.match(/^(.+?)足额购买弹窗/u)[1];
    const product = {头像框:['P1','头像框甲',100], 聊天气泡:['P2','聊天气泡乙',200], 勋章:['P3','勋章丙',300]}[type];
    if (product) replace([
      pre[0],
      `${product[0]}${product[1]}为允许购买且已上架的普通商品，U1尚未获得；价格${product[2]}金币，可佩戴日期2026年10月12日至11月11日，名称与对应资源已配置且可读取`,
      'U1当前真实金币余额1000，余额与商品配置已同步',
    ], '足额购买弹窗只依赖所选商品及本人余额，不需要另外两种装扮或原型演示说明');
  }

  if (page === 'admin-gift-detail.html' && pre[0]?.startsWith('具有礼物道具管理权限')
      && pre[1]?.includes('定制礼物J1的生效时间') && pre[0].includes('普通礼物G1')) {
    const image = /图标|图片|JPG|截图|\.jpg/u.test(JSON.stringify([point, c.操作步骤, c.预期结果]));
    replace([pre[0], ...(image ? ['截图甲.jpg与截图乙.jpg为内容不同的有效JPG素材'] : []), ...pre.slice(2)],
      '普通礼物字段保存不依赖另一件定制礼物的时间配置；图片用例才保留新旧素材对照');
  }

  if (page === 'admin-host-review.html' && /^(首次申请|平台驳回后重新申请)平台列表/u.test(point)
      && plan.外部配合?.length === 2 && pre.filter(s => s.startsWith('外部配合：')).length >= 3) {
    // The two explicit actor records retain the actions and timestamps required
    // by the cross-end state projection. Remove their combined restatement.
    const explicit = pre.filter(s => s.startsWith('外部配合：') && plan.外部配合.some(e => s.includes(e.动作)));
    if (explicit.length === 2) {
      replace([...pre.filter(s => !s.startsWith('外部配合：')), ...explicit,
        '用户提交及公会初审均成功且状态已同步；新申请尚未由平台终审，没有再次提交、并发审批或公会停用'],
        '两名外部执行者各保留一条完整动作；删除第三条组合重述并保留同步及未终审边界');
    }
  }

  // Exact duplicates are safe to remove. Similar conditions are never merged
  // automatically: they may distinguish different permissions or time bounds.
  c.前置条件 = [...new Set(pre)];
  if (!/\.(?:png|jpe?g|webp|mp4)/iu.test(JSON.stringify(c))) {
    notes.delete('环境准备：图片素材位置与证件测试材料适用限制见《测试准备说明》');
  }
  if (notes.size) plan.环境准备 = [...notes];
  else delete plan.环境准备;
  if (before !== JSON.stringify(c)) plan.前置条件复核 = {
    依据: [...new Set(reasons.length ? reasons : ['消除重复对象修饰语或完全相同的条件'])],
    说明: '仅修正本条执行准备；保留原操作、单一预期、角色及证据。未命中的业务样本保持原状。',
  };
  return plan;
}
