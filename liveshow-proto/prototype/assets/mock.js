window.LUMA_VIOLATION_TYPE_STORAGE_KEY = 'luma-admin-violation-types-v1';
window.LUMA_VIOLATION_TYPE_DEFAULTS = [
  { id: 'VT001', name: '色情低俗', names: { zh: '色情低俗', en: 'Sexual or Vulgar Content', id: 'Konten Seksual atau Vulgar', ms: 'Kandungan Seksual atau Lucah' }, sort: 1, protected: true, enabled: true, updatedAt: '2026-09-01 09:20' },
  { id: 'VT002', name: '涉及宗教政治', names: { zh: '涉及宗教政治', en: 'Religious or Political Content', id: 'Konten Agama atau Politik', ms: 'Kandungan Agama atau Politik' }, sort: 2, protected: true, enabled: true, updatedAt: '2026-09-01 09:18' },
  { id: 'VT003', name: '暴恐血腥', names: { zh: '暴恐血腥', en: 'Violence, Terrorism or Gore', id: 'Kekerasan, Terorisme, atau Darah', ms: 'Keganasan, Keganasan Melampau atau Berdarah' }, sort: 3, protected: true, enabled: true, updatedAt: '2026-09-01 09:16' },
  { id: 'VT004', name: '未成年有害', names: { zh: '未成年有害', en: 'Harmful to Minors', id: 'Berbahaya bagi Anak di Bawah Umur', ms: 'Memudaratkan Kanak-kanak' }, sort: 4, protected: false, enabled: true, updatedAt: '2026-09-01 09:14' },
  { id: 'VT005', name: '其它', names: { zh: '其它', en: 'Other', id: 'Lainnya', ms: 'Lain-lain' }, sort: 5, protected: false, enabled: true, updatedAt: '2026-09-01 09:12' }
];
window.LUMA_READ_VIOLATION_TYPES = () => {
  try {
    const storage = window.parent && window.parent !== window ? window.parent.localStorage : localStorage;
    const saved = JSON.parse(storage.getItem(window.LUMA_VIOLATION_TYPE_STORAGE_KEY) || 'null');
    if (Array.isArray(saved)) return saved.map((item) => {
      const fallback = window.LUMA_VIOLATION_TYPE_DEFAULTS.find((entry) => entry.id === item.id);
      const names = {
        ...(fallback?.names || {}),
        ...(item.names || {}),
        zh: item.names?.zh || item.name || fallback?.name || ''
      };
      return {
        ...item,
        name: names.zh,
        names,
        enabled: item.protected ? true : item.enabled !== false
      };
    });
  } catch (error) {}
  return window.LUMA_VIOLATION_TYPE_DEFAULTS.map((item) => ({ ...item, names: { ...item.names } }));
};
window.LUMA_REPORT_TYPES = window.LUMA_READ_VIOLATION_TYPES()
  .filter((item) => item.enabled)
  .sort((left, right) => left.sort - right.sort)
  .map((item) => item.name);

window.LUMA_MOCK = {
  user: { name: 'Andi', id: '88231007', coins: '12.580', level: '等级 12' },
  customerService: { whatsapp: '+62 812-3456-7890', email: 'support@lumalive.id' },
  auth: {
    userName: 'Andi',
    defaultCountryCode: '+62',
    profileCompletion: {
      defaultNickname: 'Luma 用户 7264',
      defaultAvatar: { id: 'luma', text: 'L' },
      avatarOptions: [
        { id: 'luma', text: 'L' },
        { id: 'sun', text: '日' },
        { id: 'moon', text: '月' }
      ]
    }
  },
  myProfile: { name: 'Andi', id: '88231007', avatar: '安', gender: '男', region: '雅加达', birthday: '1998-06-18', signature: '喜欢音乐，也喜欢认识新朋友。', wealthLevel: '财富 Lv.12' },
  profileEditRiskDemo: { compliantNickname: 'Andi Live', nonCompliantNickname: '违规昵称' },
  myDecorations: {
    avatarFrames: [
      { id: 'frame-starlight', name: '星光边框', mark: '✦', validity: '14/09/2026-31/12/2026', acquiredAt: '2026-09-14T10:00:00', equipped: true },
      { id: 'frame-moon', name: '月光边框', mark: '☾', validity: '14/09/2026-31/03/2027', acquiredAt: '2026-09-13T10:00:00' },
      { id: 'frame-crown', name: '王冠边框', mark: '♛', validity: '永久', acquiredAt: '2026-09-12T10:00:00' },
      { id: 'frame-night', name: '夜幕边框', mark: '◆', validity: '01/09/2026-30/09/2026', acquiredAt: '2026-09-01T10:00:00' },
      { id: 'frame-spring', name: '春日边框', mark: '✿', validity: '14/09/2026-31/12/2026', acquiredAt: '2026-09-10T10:00:00' },
      { id: 'frame-sound', name: '律动边框', mark: '♫', validity: '01/08/2026-31/08/2026', acquiredAt: '2026-08-01T10:00:00', expired: true }
    ],
    chatBubbles: [
      { id: 'bubble-starlight', name: '星光气泡', mark: '✦', validity: '14/09/2026-31/12/2026', acquiredAt: '2026-09-14T11:00:00', equipped: true },
      { id: 'bubble-cloud', name: '云朵气泡', mark: '☁', validity: '永久', acquiredAt: '2026-09-10T11:00:00' },
      { id: 'bubble-music', name: '音符气泡', mark: '♫', validity: '14/09/2026-31/03/2027', acquiredAt: '2026-09-13T11:00:00' },
      { id: 'bubble-love', name: '心动气泡', mark: '♡', validity: '14/09/2026-31/12/2026', acquiredAt: '2026-09-12T11:00:00' },
      { id: 'bubble-night', name: '夜色气泡', mark: '☾', validity: '永久', acquiredAt: '2026-09-01T11:00:00' },
      { id: 'bubble-ribbon', name: '丝带气泡', mark: '⌁', validity: '01/08/2026-31/08/2026', acquiredAt: '2026-08-01T11:00:00', expired: true }
    ],
    medals: [
      { id: 'medal-newcomer', name: '新星勋章', mark: '✦', validity: '14/09/2026-31/12/2026', acquiredAt: '2026-09-14T12:00:00', equipped: true },
      { id: 'medal-fan', name: '真爱粉勋章', mark: '♡', validity: '永久', acquiredAt: '2026-09-13T12:00:00', equipped: true },
      { id: 'medal-singer', name: '音乐达人', mark: '♫', validity: '14/09/2026-31/03/2027', acquiredAt: '2026-09-12T12:00:00', equipped: true },
      { id: 'medal-guardian', name: '守护勋章', mark: '♛', validity: '永久', acquiredAt: '2026-09-01T12:00:00' },
      { id: 'medal-active', name: '活跃达人', mark: '☼', validity: '14/09/2026-31/12/2026', acquiredAt: '2026-09-10T12:00:00' },
      { id: 'medal-gift', name: '心意礼物', mark: '◇', validity: '14/09/2026-31/12/2026', acquiredAt: '2026-09-05T12:00:00' }
    ],
    shop: [
      { id: 'shop-frame-aurora', type: 'avatarFrame', name: '极光头像框', mark: '✦', price: 680, validity: '14/09/2026-31/12/2026' },
      { id: 'shop-frame-galaxy', type: 'avatarFrame', name: '星河头像框', mark: '◆', price: 18800, validity: '永久' },
      { id: 'shop-frame-eclipse', type: 'avatarFrame', name: '月蚀头像框', mark: '☾', price: 980, validity: '14/09/2026-31/01/2027' },
      { id: 'shop-frame-firework', type: 'avatarFrame', name: '花火头像框', mark: '✿', price: 1280, validity: '14/09/2026-31/12/2026' },
      { id: 'shop-frame-soundwave', type: 'avatarFrame', name: '音浪头像框', mark: '♫', price: 2680, validity: '永久' },
      { id: 'shop-frame-orbit', type: 'avatarFrame', name: '星轨头像框', mark: '◎', price: 5200, validity: '14/09/2026-31/03/2027' },
      { id: 'shop-bubble-neon', type: 'chatBubble', name: '霓虹气泡', mark: '♫', price: 520, validity: '14/09/2026-31/12/2026' },
      { id: 'shop-bubble-dream', type: 'chatBubble', name: '梦境气泡', mark: '☾', price: 1280, validity: '永久' },
      { id: 'shop-bubble-wish', type: 'chatBubble', name: '星愿气泡', mark: '✦', price: 660, validity: '14/09/2026-30/11/2026' },
      { id: 'shop-bubble-cloudsea', type: 'chatBubble', name: '云海气泡', mark: '☁', price: 880, validity: '14/09/2026-31/12/2026' },
      { id: 'shop-bubble-heart', type: 'chatBubble', name: '心语气泡', mark: '♡', price: 1680, validity: '永久' },
      { id: 'shop-bubble-aurora', type: 'chatBubble', name: '极光气泡', mark: '◇', price: 3200, validity: '14/09/2026-31/03/2027' },
      { id: 'shop-medal-spark', type: 'medal', name: '闪耀之星', mark: '✦', price: 900, validity: '14/09/2026-31/12/2026' },
      { id: 'shop-medal-crown', type: 'medal', name: '荣耀勋章', mark: '♛', price: 18800, validity: '永久' },
      { id: 'shop-medal-popular', type: 'medal', name: '人气之星', mark: '★', price: 1200, validity: '14/09/2026-31/12/2026' },
      { id: 'shop-medal-guardian', type: 'medal', name: '守护之心', mark: '♡', price: 2200, validity: '永久' },
      { id: 'shop-medal-music', type: 'medal', name: '音乐新锐', mark: '♫', price: 1680, validity: '14/09/2026-31/01/2027' },
      { id: 'shop-medal-party', type: 'medal', name: '派对达人', mark: '☼', price: 3600, validity: '14/09/2026-31/03/2027' }
    ]
  },
  settings: { phone: '+62 812****3107', email: 'an***@mail.com', language: 'id', liveReminder: true, coins: '12.580' },
  accountSecurity: {
    phone: { value: '81264373107', dialCode: '+62', masked: '+62 812****3107', nextChangeAt: null },
    email: { value: 'andi.pratama@example.com', masked: 'an***@example.com', nextChangeAt: null },
    hasPassword: true,
    providers: {
      google: { name: 'Google', account: null, candidate: 'andi.pratama@example.com', subject: 'google-andi-88231007' },
      apple: { name: 'Apple', account: null, candidate: 'a***@privaterelay.appleid.com', subject: 'apple-andi-88231007' },
      tiktok: { name: 'TikTok', account: '@andi.live', candidate: '@andi.live', subject: 'tiktok-andi-88231007' },
      facebook: { name: 'Facebook', account: null, candidate: 'Andi Pratama', subject: 'facebook-andi-88231007' }
    }
  },
  liveRoom: {
    host: 'Sari',
    hostId: '62010001',
    title: '今晚唱到你睡着',
    viewers: '12.4K',
    fanCount: '356',
    roomType: '普通房',
    reportReasons: window.LUMA_REPORT_TYPES,
    mutedUsers: [
      { name: 'Nila', avatar: 'N' },
      { name: 'Rina', avatar: 'R' },
      { name: 'Budi', avatar: 'B' }
    ],
    focusViewers: [
      { name: 'Lina', avatar: 'L', wealthLevel: '财富 Lv.18', medal: '音乐勋章' },
      { name: 'Maya', avatar: 'M', wealthLevel: '财富 Lv.15', medal: '真爱粉勋章', specialTag: '新粉丝' },
      { name: 'Rina', avatar: 'R', wealthLevel: '财富 Lv.20', medal: '守护勋章', specialTag: '本场最高' },
      { name: 'Nadia', avatar: 'N', wealthLevel: '财富 Lv.22', medal: '活跃勋章', specialTag: '未加入粉丝团' }
    ]
  },
  hosts: [
    { id: '62010001', name: 'Sari', firstHostApprovedAt: '2026-06-01T10:00:00+07:00', live: true, accountStatus: 'normal', title: '今晚唱到你睡着', meta: '唱歌 · 雅加达', visits: '12.4K' },
    { id: '62010002', name: 'Dewi', firstHostApprovedAt: '2026-06-12T14:00:00+07:00', live: true, accountStatus: 'normal', title: '聊聊今天的事', meta: '聊天', visits: '8.2K' },
    { id: '62010003', name: 'Maya', firstHostApprovedAt: '2026-07-03T09:30:00+07:00', live: false, accountStatus: 'normal', title: '专场演出', meta: '才艺', visits: '3.1K' },
    { id: '88231004', name: 'Ayu', firstHostApprovedAt: '2026-07-16T11:00:00+07:00', live: false, accountStatus: 'normal', title: '新人报到', meta: '跳舞 · 万隆', visits: '892', blocked: true },
    { id: '88231005', name: 'Intan', firstHostApprovedAt: '2026-07-21T15:00:00+07:00', live: true, accountStatus: 'normal', title: '随机舞蹈', meta: '跳舞', visits: '5.6K', ticket: '10' },
    { id: '88231006', name: 'Lala', firstHostApprovedAt: '2026-07-25T16:00:00+07:00', live: true, accountStatus: 'normal', title: '粉丝专属夜', meta: '粉丝团成员可进入', visits: '—', locked: true, plazaVisible: true, fanClubOnly: true, password: '123456' },
    { id: '88231008', name: 'Tika', firstHostApprovedAt: '2026-08-20T10:00:00+07:00', live: true, accountStatus: 'normal', title: '午后听歌', meta: '唱歌', visits: '326' },
    { id: '88231009', name: 'Wulan', firstHostApprovedAt: '2026-08-20T10:00:00+07:00', live: true, accountStatus: 'normal', title: '朋友小聚', meta: '聊天', locked: true, plazaVisible: false, password: '246810' },
    { id: '88231010', name: 'Fitri', firstHostApprovedAt: '2026-08-19T14:30:00+07:00', live: true, accountStatus: 'normal', title: '聊聊周末', meta: '聊天', visits: '281' },
    { id: '88231011', name: 'Eka', firstHostApprovedAt: '2026-08-19T14:30:00+07:00', live: true, accountStatus: 'normal', title: '一起跳舞', meta: '跳舞', visits: '468' },
    { id: '88231012', name: 'Yuni', firstHostApprovedAt: '2026-08-18T09:00:00+07:00', live: false, accountStatus: 'normal', title: '晚间音乐', meta: '唱歌', visits: '192' },
    { id: '88231013', name: 'Hana', firstHostApprovedAt: '2026-08-17T18:00:00+07:00', live: true, accountStatus: 'normal', title: '今天的好心情', meta: '聊天', visits: '537' },
    { id: '88231014', name: 'Zahra', firstHostApprovedAt: '2026-08-16T13:00:00+07:00', live: true, accountStatus: 'normal', title: '唱首喜欢的歌', meta: '唱歌', visits: '419' },
    { id: '88231015', name: 'Olive', firstHostApprovedAt: '2026-08-15T11:00:00+07:00', live: true, accountStatus: 'normal', title: '才艺时间', meta: '才艺', visits: '305' }
  ],
  platformHostRanking: {
    day: [
      { rank: 1, hostKey: 'sari', name: 'Sari', avatar: 'S', level: '主播 Lv.20', received: '18.460', viewers: '12.4K', followers: '+186' },
      { rank: 2, hostKey: 'dewi', name: 'Dewi', avatar: 'D', level: '主播 Lv.18', received: '16.280', viewers: '10.8K', followers: '+142' },
      { rank: 3, hostKey: 'maya', name: 'Maya', avatar: 'M', level: '主播 Lv.16', received: '12.920', viewers: '8.6K', followers: '+108' },
      { rank: 4, hostKey: 'ayu', name: 'Ayu', avatar: 'A', level: '主播 Lv.8', received: '8.640', viewers: '6.4K', followers: '+86' }
    ],
    week: [
      { rank: 1, hostKey: 'dewi', name: 'Dewi', avatar: 'D', level: '主播 Lv.18', received: '86.240', viewers: '48.6K', followers: '+682' },
      { rank: 2, hostKey: 'sari', name: 'Sari', avatar: 'S', level: '主播 Lv.20', received: '82.680', viewers: '45.8K', followers: '+640' },
      { rank: 3, hostKey: 'maya', name: 'Maya', avatar: 'M', level: '主播 Lv.16', received: '62.430', viewers: '36.2K', followers: '+506' },
      { rank: 4, hostKey: 'ayu', name: 'Ayu', avatar: 'A', level: '主播 Lv.8', received: '41.860', viewers: '24.8K', followers: '+328' }
    ],
    month: [
      { rank: 1, hostKey: 'sari', name: 'Sari', avatar: 'S', level: '主播 Lv.20', received: '328.680', viewers: '186.4K', followers: '+2.640' },
      { rank: 2, hostKey: 'dewi', name: 'Dewi', avatar: 'D', level: '主播 Lv.18', received: '312.460', viewers: '174.8K', followers: '+2.420' },
      { rank: 3, hostKey: 'maya', name: 'Maya', avatar: 'M', level: '主播 Lv.16', received: '248.920', viewers: '142.6K', followers: '+1.860' },
      { rank: 4, hostKey: 'ayu', name: 'Ayu', avatar: 'A', level: '主播 Lv.8', received: '164.580', viewers: '96.4K', followers: '+1.208' }
    ]
  },
  platformContributionRanking: {
    day: [
      { rank: 1, name: 'Rina', avatar: 'R', wealthLevel: '财富 Lv.28', contribution: '26.840' },
      { rank: 2, name: 'Budi', avatar: 'B', wealthLevel: '财富 Lv.24', contribution: '22.560' },
      { rank: 3, name: 'Lina', avatar: 'L', wealthLevel: '财富 Lv.22', contribution: '19.280' },
      { rank: 4, name: 'Tika', avatar: 'T', wealthLevel: '财富 Lv.18', contribution: '15.860' }
    ],
    week: [
      { rank: 1, name: 'Budi', avatar: 'B', wealthLevel: '财富 Lv.24', contribution: '128.560' },
      { rank: 2, name: 'Rina', avatar: 'R', wealthLevel: '财富 Lv.28', contribution: '116.840' },
      { rank: 3, name: 'Lina', avatar: 'L', wealthLevel: '财富 Lv.22', contribution: '98.460' },
      { rank: 4, name: 'Tika', avatar: 'T', wealthLevel: '财富 Lv.18', contribution: '72.280' }
    ],
    month: [
      { rank: 1, name: 'Rina', avatar: 'R', wealthLevel: '财富 Lv.28', contribution: '468.260' },
      { rank: 2, name: 'Lina', avatar: 'L', wealthLevel: '财富 Lv.22', contribution: '426.880' },
      { rank: 3, name: 'Budi', avatar: 'B', wealthLevel: '财富 Lv.24', contribution: '398.640' },
      { rank: 4, name: 'Tika', avatar: 'T', wealthLevel: '财富 Lv.18', contribution: '286.420' }
    ]
  },
  search: {
    entries: [
      { isHost: true, roomId: '62010001', id: '62010001', name: 'Sari', avatar: 'S', live: true },
      { isHost: true, roomId: '62020002', id: '62020002', name: 'Dewi', avatar: 'D', live: true },
      { isHost: true, roomId: '62010003', id: '62010003', name: 'Maya', avatar: 'M', live: false },
      { isHost: true, roomId: '88231004', id: '88231004', name: 'Ayu', avatar: 'A', live: false },
      { id: '88231007', name: 'Andi', avatar: '安', isHost: false, live: false },
      { id: '62010007', name: 'Nara', avatar: 'N', isHost: false, live: false }
    ]
  },
  followingHosts: [
    { name: 'Sari', avatar: 'S', description: '每晚 9 点，和 Sari 一起听歌聊天。', isHost: true, followedAt: '2026-07-20T12:00:00', live: true },
    { name: 'Dewi', avatar: 'D', description: '分享日常，也分享今天的小确幸。', isHost: true, followedAt: '2026-07-19T12:00:00', live: true },
    { name: 'Maya', avatar: 'M', description: '周末专场演出，期待和你见面。', isHost: true, followedAt: '2026-07-18T12:00:00', live: false },
    { name: 'Ayu', avatar: 'A', description: '新人舞蹈主播，记录每一次进步。', isHost: true, followedAt: '2026-07-17T12:00:00', live: false }
  ],
  hostProfiles: {
    sari: { key: 'sari', name: 'Sari', id: '62010001', avatar: 'S', gender: '女', age: 24, description: '每晚 9 点，和 Sari 一起听歌聊天。', hostLevel: 'Lv.20', wealthLevel: 'Lv.28', followers: '18.6K', following: '126', viewers: '36.8K', sent: '6.420', fanClubName: 'Sari 的粉丝团', fanClubLevel: 'Lv.8', fanClubMemberCount: '356', giftKindsReceived: 12, giftKindsTotal: 45, giftTotal: '12,680', gifts: [{ name: '星光', icon: '☆', count: '5,240' }, { name: '麦克风', icon: '♩', count: '3,860' }, { name: '鲜花', icon: '✦', count: '2,980' }, { name: '皇冠', icon: '♛', count: '600' }], contributionLeaders: ['R', 'M', 'D'], isFriend: false, live: true },
    dewi: { key: 'dewi', name: 'Dewi', id: '62010002', avatar: 'D', gender: '女', age: 26, description: '和 Dewi 一起听歌，分享今天的心情。', hostLevel: 'Lv.18', wealthLevel: 'Lv.22', followers: '12.4K', following: '98', viewers: '24.6K', sent: '4.820', fanClubName: 'Dewi 甜心团', fanClubLevel: 'Lv.3', fanClubMemberCount: '214', giftKindsReceived: 10, giftKindsTotal: 45, giftTotal: '8,360', gifts: [{ name: '星光', icon: '☆', count: '3,420' }, { name: '麦克风', icon: '♩', count: '2,460' }, { name: '鲜花', icon: '✦', count: '2,080' }, { name: '皇冠', icon: '♛', count: '400' }], contributionLeaders: ['R', 'N', 'B'], isFriend: false, live: true },
    maya: { key: 'maya', name: 'Maya', id: '62010003', avatar: 'M', gender: '女', age: 25, description: '周末专场演出，期待和你见面。', hostLevel: 'Lv.16', wealthLevel: 'Lv.24', followers: '9.8K', following: '84', viewers: '18.9K', sent: '3.960', fanClubName: 'Maya 的听友会', fanClubLevel: 'Lv.5', fanClubMemberCount: '186', giftKindsReceived: 8, giftKindsTotal: 45, giftTotal: '6,420', gifts: [{ name: '星光', icon: '☆', count: '2,640' }, { name: '麦克风', icon: '♩', count: '1,820' }, { name: '鲜花', icon: '✦', count: '1,560' }, { name: '皇冠', icon: '♛', count: '400' }], contributionLeaders: ['A', 'T', 'I'], isFriend: false, live: false },
    ayu: { key: 'ayu', name: 'Ayu', id: '88231004', avatar: 'A', gender: '女', age: 22, description: '新人舞蹈主播，记录每一次进步。', hostLevel: 'Lv.8', wealthLevel: 'Lv.14', followers: '3.2K', following: '52', viewers: '6.4K', sent: '1.260', fanClubName: 'Ayu 的粉丝团', fanClubLevel: 'Lv.3', fanClubMemberCount: '92', giftKindsReceived: 5, giftKindsTotal: 45, giftTotal: '1,860', gifts: [{ name: '星光', icon: '☆', count: '720' }, { name: '麦克风', icon: '♩', count: '520' }, { name: '鲜花', icon: '✦', count: '520' }, { name: '皇冠', icon: '♛', count: '100' }], contributionLeaders: ['N', 'B', 'W'], isFriend: false, live: false }
  },
  giftCatalog: [
    { name: '星光', icon: '☆', receivedBy: { sari: '5,240' } }, { name: '麦克风', icon: '♩', receivedBy: { sari: '3,860' } }, { name: '鲜花', icon: '✦', receivedBy: { sari: '2,980' } },
    { name: '皇冠', icon: '♛', receivedBy: { sari: '600' } }, { name: '心动', icon: '♡', receivedBy: { sari: '880' } }, { name: '流星', icon: '☄', receivedBy: { sari: '620' } },
    { name: '月光', icon: '☾', receivedBy: { sari: '540' } }, { name: '海豚', icon: '◇', receivedBy: { sari: '420' } }, { name: '小熊', icon: '◆', receivedBy: { sari: '300' } },
    { name: '音符', icon: '♫', receivedBy: { sari: '260' } }, { name: '彩虹', icon: '◌', receivedBy: { sari: '180' } }, { name: '星球', icon: '◉', receivedBy: { sari: '160' } },
    { name: '礼盒', icon: '▣' }, { name: '棒棒糖', icon: '●' }, { name: '气球', icon: '○' },
    { name: '蝴蝶结', icon: '⌁' }, { name: '魔法书', icon: '▤' }, { name: '纸飞机', icon: '▷' },
    { name: '蛋糕', icon: '◒' }, { name: '甜甜圈', icon: '◎' }, { name: '咖啡', icon: '◕' },
    { name: '玫瑰', icon: '✿' }, { name: '郁金香', icon: '❀' }, { name: '向日葵', icon: '✽' },
    { name: '吉他', icon: '♬' }, { name: '唱片', icon: '◍' }, { name: '耳机', icon: '⌂' },
    { name: '跑车', icon: '▱' }, { name: '游艇', icon: '⌒' }, { name: '城堡', icon: '♜' },
    { name: '火箭', icon: '▲' }, { name: '热气球', icon: '◐' }, { name: '摩天轮', icon: '⊙' },
    { name: '钻石', icon: '◆' }, { name: '宝箱', icon: '▤' }, { name: '魔法杖', icon: '✧' },
    { name: '天使', icon: '♧' }, { name: '独角兽', icon: '♘' }, { name: '凤凰', icon: '♤' },
    { name: '银河', icon: '✦' }, { name: '极光', icon: '≈' }, { name: '许愿池', icon: '♨' },
    { name: '水晶球', icon: '◈' }, { name: '音乐盒', icon: '▥' }, { name: '王座', icon: '♕' }
  ],
  friends: [
    { name: 'Sari', avatar: 'S', level: 'Lv.20', badges: ['勋章1', '勋章2'], profileType: 'host', profileKey: 'sari' },
    { name: 'Budi', avatar: 'B', level: 'Lv.12', badges: ['勋章1'], profileType: 'user', profileKey: 'budi' },
    { name: 'Dewi', avatar: 'D', level: 'Lv.8', badges: ['勋章2'], profileType: 'host', profileKey: 'dewi' },
    { name: 'Maya', avatar: 'M', level: 'Lv.16', badges: ['勋章1'], profileType: 'host', profileKey: 'maya' }
  ],
  followers: [
    { name: 'Sari', avatar: 'S', level: 'Lv.20', badges: ['勋章1', '勋章2'], profileType: 'host', profileKey: 'sari' },
    { name: 'Budi', avatar: 'B', level: 'Lv.12', badges: ['勋章1'], profileType: 'user', profileKey: 'budi' },
    { name: 'Dewi', avatar: 'D', level: 'Lv.8', badges: ['勋章2'], profileType: 'host', profileKey: 'dewi' },
    { name: 'Maya', avatar: 'M', level: 'Lv.16', badges: ['勋章1'], profileType: 'host', profileKey: 'maya' }
  ],
  socialRelations: {
    budi: { followers: ['sari', 'dewi', 'maya'], following: ['sari', 'maya'] },
    sari: { followers: ['budi', 'dewi', 'maya'], following: ['budi', 'maya'] },
    dewi: { followers: ['budi', 'sari'], following: ['sari', 'ayu'] },
    maya: { followers: ['budi', 'sari'], following: ['sari', 'dewi'] },
    ayu: { followers: ['budi', 'dewi'], following: ['sari', 'maya'] }
  },
  inviteFriends: {
    invitedCount: 6,
    totalReward: '60',
    pageSize: 3,
    records: [
      { nickname: 'Nila', registeredAt: '2026.08.09' },
      { nickname: 'Tika', registeredAt: '2026.08.06' },
      { nickname: 'Rina', registeredAt: '2026.08.02' },
      { nickname: 'Budi', registeredAt: '2026.07.29' },
      { nickname: 'Dewi', registeredAt: '2026.07.24' },
      { nickname: 'Maya', registeredAt: '2026.07.18' }
    ]
  },
  userProfile: {
    name: 'Budi', id: '88231008', avatar: 'B', wealthLevel: '财富 Lv.12', description: '每晚 9 点，和朋友一起听歌聊天。', followers: '8.6K', following: '126', sent: '6.420', isFollowed: false, isFriend: false,
    outfits: ['勋章1', '勋章2'],
    fanClubs: [
      { name: 'Sari 的粉丝团', hostKey: 'sari', hostName: 'Sari', hostAvatar: 'S', fanLevel: '粉丝 Lv.8', intimacy: '12.560' },
      { name: 'Maya 的听友会', hostKey: 'maya', hostName: 'Maya', hostAvatar: 'M', fanLevel: '粉丝 Lv.5', intimacy: '4.260' }
    ]
  },
  blacklist: [
    { name: 'Nila', avatar: 'N' },
    { name: 'Rina', avatar: 'R' }
  ],
  configuredGuilds: [
    { id: 'G10021', name: 'Jakarta Star Agency', logo: 'JS', description: '陪伴新人主播成长，打造高质量直播内容。', hosts: '126', applicationState: 'pending', status: 'enabled' },
    { id: 'G10036', name: 'Bali Live Agency', logo: 'BL', description: '汇聚音乐与生活方式主播的创作社群。', hosts: '84', applicationState: 'joined', status: 'enabled' },
    { id: 'G10058', name: 'Bandung Voice Agency', logo: 'BV', description: '专注声音互动与才艺直播的主播公会。', hosts: '63', applicationState: 'apply', status: 'enabled' },
    { id: 'G10072', name: 'Surabaya Rhythm Agency', logo: 'SR', description: '为新主播提供直播培训与日常运营支持。', hosts: '52', applicationState: 'apply', status: 'enabled' },
    { id: 'G10089', name: 'Medan Spark Agency', logo: 'MS', description: '发现本地特色内容，连接更多直播观众。', hosts: '41', applicationState: 'apply', status: 'enabled' }
  ],
  // 公会中心使用 configuredGuilds；本目录同时保留历史申请与状态示例所需的公会资料。
  guilds: [
    { id: 'G10021', name: 'Jakarta Star Agency', logo: 'JS', description: '陪伴新人主播成长，打造高质量直播内容。', hosts: '126', applicationState: 'pending', status: 'enabled' },
    { id: 'G10036', name: 'Bali Live Agency', logo: 'BL', description: '汇聚音乐与生活方式主播的创作社群。', hosts: '84', applicationState: 'joined', status: 'enabled' },
    { id: 'G10058', name: 'Bandung Voice Agency', logo: 'BV', description: '专注声音互动与才艺直播的主播公会。', hosts: '63', applicationState: 'apply', status: 'enabled' },
    { id: 'G10072', name: 'Surabaya Rhythm Agency', logo: 'SR', description: '为新主播提供直播培训与日常运营支持。', hosts: '52', applicationState: 'apply', status: 'enabled' },
    { id: 'G10089', name: 'Medan Spark Agency', logo: 'MS', description: '发现本地特色内容，连接更多直播观众。', hosts: '41', applicationState: 'apply', status: 'enabled' },
    { id: 'G10103', name: 'Yogyakarta Aurora Agency', logo: 'YA', description: '陪伴音乐与才艺主播共同成长。', hosts: '68', applicationState: 'joined', status: 'enabled' },
    { id: 'G10116', name: 'Semarang Breeze Agency', logo: 'SB', description: '为主播提供日常运营与内容支持。', hosts: '57', applicationState: 'joined', status: 'enabled' },
    { id: 'G10128', name: 'Malang Horizon Agency', logo: 'MH', description: '为才艺主播提供内容与运营支持。', hosts: '46', applicationState: 'apply', status: 'enabled' }
  ],
  guildApplications: [
    { guild: 'Jakarta Star Agency', appliedAt: '2026-08-05 10:24', status: '申请中' }
  ],
  guildMemberships: {
    pending: { guild: 'Jakarta Star Agency', status: '入会审核中', appliedAt: '2026-08-05 10:24' },
    joined: { guild: 'Jakarta Star Agency', status: '已入会', appliedAt: '2026-07-10 09:18', joinedAt: '2026-07-13 15:42' },
    leaving: { guild: 'Jakarta Star Agency', status: '退会审核中', appliedAt: '2026-07-10 09:18', joinedAt: '2026-07-13 15:42', exitAppliedAt: '2026-08-15 09:41' },
    exited: { guild: 'Jakarta Star Agency', status: '已退会', appliedAt: '2026-07-10 09:18', joinedAt: '2026-07-13 15:42', exitedAt: '2026-08-02 18:10' },
    rejected: { guild: 'Bandung Voice Agency', status: '入会被驳回', appliedAt: '2026-05-30 11:06', reviewedAt: '2026-06-01 09:20', rejectionReason: '请补充清晰的认证材料' }
  },
  guildHistory: [
    { guild: 'Bandung Voice Agency', status: '入会被驳回', appliedAt: '2026-05-30 11:06', reviewedAt: '2026-06-01 09:20' },
    { guild: 'Bali Live Agency', status: '已退会', appliedAt: '2026-04-16 16:08', joinedAt: '2026-04-18 14:30', exitedAt: '2026-05-26 20:15' }
  ],
  guildRelationOrders: [
    { guildId: 'G10103', relationStatus: '已入会', orders: [
      { type: '加入申请单', status: '已通过', submittedAt: '2026-07-22 10:15', processedAt: '2026-07-24 14:30', application: {
        name: 'Andi', phone: '+62 812 7310 6207', documentType: 'KTP',
        portrait: 'Andi-本人照片.jpg', documentFront: 'KTP-Andi-正面.jpg', documentBack: 'KTP-Andi-反面.jpg'
      } }
    ] },
    { guildId: 'G10116', relationStatus: '退会审核中', orders: [
      { type: '加入申请单', status: '已通过', submittedAt: '2026-06-08 11:10', processedAt: '2026-06-10 15:20', application: {
        name: 'Andi', phone: '+62 812 7310 6207', documentType: 'KTP',
        portrait: 'Andi-本人照片.jpg', documentFront: 'KTP-Andi-正面.jpg', documentBack: 'KTP-Andi-反面.jpg'
      } },
      { type: '退出申请单', status: '申请中', submittedAt: '2026-08-12 16:40', reason: '近期工作安排调整，申请退出公会。' }
    ] },
    { guildId: 'G10089', relationStatus: '入会已失效', orders: [
      { type: '加入申请单', status: '已失效', submittedAt: '2026-06-29 09:30', processedAt: '2026-06-30 11:20', invalidReason: '申请公会已停用', application: {
        name: 'Andi', phone: '+62 812 7310 6207', documentType: 'KTP', portrait: 'Andi-本人照片.jpg', documentFront: 'KTP-Andi-正面.jpg', documentBack: 'KTP-Andi-反面.jpg'
      } }
    ] },
    { guildId: 'G10072', relationStatus: '入会审核中', orders: [
      { type: '加入申请单', status: '申请中', submittedAt: '2026-08-10 09:30', application: {
        name: 'Andi', phone: '+62 812 7310 6207', documentType: 'KTP',
        portrait: 'Andi-本人照片.jpg', documentFront: 'KTP-Andi-正面.jpg', documentBack: 'KTP-Andi-反面.jpg'
      } }
    ] },
    { guildId: 'G10021', relationStatus: '退会被驳回', orders: [
      { type: '加入申请单', status: '已驳回', submittedAt: '2026-06-24 14:16', processedAt: '2026-06-26 10:08', rejectionReason: '认证材料信息不完整，请补充后重新提交。', application: {
        name: 'Andi', phone: '+62 812 7310 6207', documentType: 'KTP',
        portrait: 'Andi-本人照片.jpg', documentFront: 'KTP-Andi-正面.jpg', documentBack: 'KTP-Andi-反面.jpg'
      } },
      { type: '加入申请单', status: '已通过', submittedAt: '2026-07-10 09:18', processedAt: '2026-07-13 15:42', application: {
        name: 'Andi', phone: '+62 812 7310 6207', documentType: 'KTP',
        portrait: 'Andi-本人照片.jpg', documentFront: 'KTP-Andi-正面.jpg', documentBack: 'KTP-Andi-反面.jpg'
      } },
      { type: '退出申请单', status: '已驳回', submittedAt: '2026-08-08 18:24', processedAt: '2026-08-09 09:30', reason: '近期直播安排变更，暂不继续在公会开展直播。', rejectionReason: '存在待结算的主播收益，请完成结算后再申请退出。' }
    ] },
    { guildId: 'G10058', relationStatus: '入会被驳回', orders: [
      { type: '加入申请单', status: '已驳回', submittedAt: '2026-05-30 11:06', processedAt: '2026-06-01 09:20', rejectionReason: '请补充清晰的认证材料', application: {
        name: 'Andi', phone: '+62 812 7310 6207', documentType: 'KTP',
        portrait: 'Andi-本人照片.jpg', documentFront: 'KTP-Andi-正面.jpg', documentBack: 'KTP-Andi-反面.jpg'
      } }
    ] },
    { guildId: 'G10036', relationStatus: '已退会', orders: [
      { type: '加入申请单', status: '已通过', submittedAt: '2026-04-16 16:08', processedAt: '2026-04-18 14:30', application: {
        name: 'Andi', phone: '+62 812 7310 6207', documentType: 'KTP',
        portrait: 'Andi-本人照片.jpg', documentFront: 'KTP-Andi-正面.jpg', documentBack: 'KTP-Andi-反面.jpg'
      } },
      { type: '退出申请单', status: '已失效', submittedAt: '2026-05-24 11:30', processedAt: '2026-05-26 20:15', invalidReason: '主播已被公会移除', reason: '近期直播安排变更，暂不继续在公会开展直播。' },
      { type: '公会移除记录', submittedAt: '2026-05-26 20:15', processedAt: '2026-05-26 20:15' }
    ] },
    { guildId: 'G10128', relationStatus: '已退会', orders: [
      { type: '加入申请单', status: '已通过', submittedAt: '2026-07-02 10:15', processedAt: '2026-07-04 14:30', application: {
        name: 'Andi', phone: '+62 812 7310 6207', documentType: 'KTP',
        portrait: 'Andi-本人照片.jpg', documentFront: 'KTP-Andi-正面.jpg', documentBack: 'KTP-Andi-反面.jpg'
      } },
      { type: '公会移除记录', submittedAt: '2026-08-20 10:20', processedAt: '2026-08-20 10:20' }
    ] }
  ],
  guildDetailPendingExit: {
    type: '退出申请单', status: '申请中', submittedAt: '2026-08-11 10:30', reason: '近期直播安排变更，暂不继续在公会开展直播。'
  },
  guildDetailApprovedExit: {
    type: '退出申请单', status: '已通过', submittedAt: '2026-08-12 10:30', processedAt: '2026-08-13 11:20', reason: '计划调整直播方向。'
  },
  guildDetailRemovalEvent: {
    type: '公会移除记录', submittedAt: '2026-08-20 10:20', processedAt: '2026-08-20 10:20'
  },
  myFanClubs: [
    { id: 'sari', host: 'Sari', avatar: 'S', name: 'Sari 的粉丝团', fanClubLevel: 'Lv.8', fanLevel: 'Lv.10', intimacy: '12.560', totalContribution: '36.820', intimacyRank: '18', leaders: ['R', 'M', 'D'], fanRank: '26', joined: '2026.07.11', live: true },
    { id: 'maya', host: 'Maya', avatar: 'M', name: 'Maya 的听友会', fanClubLevel: 'Lv.5', fanLevel: 'Lv.6', intimacy: '4.260', totalContribution: '12.480', intimacyRank: '42', leaders: ['A', 'T', 'I'], fanRank: '65', joined: '2026.06.29', live: false },
    { id: 'dewi', host: 'Dewi', avatar: 'D', name: 'Dewi 甜心团', fanClubLevel: 'Lv.3', fanLevel: 'Lv.3', intimacy: '980', totalContribution: '3.260', intimacyRank: '96', leaders: ['安'], fanRank: '1', joined: '2026.07.06', live: true }
  ],
  fanContributionRanking: [
    { rank: 1, name: 'Rina', avatar: 'R', wealthLevel: '财富 Lv.28', fanLevel: '粉丝 Lv.15', contribution: '86.420' },
    { rank: 2, name: 'Maya', avatar: 'M', wealthLevel: '财富 Lv.24', fanLevel: '粉丝 Lv.13', contribution: '72.860' },
    { rank: 3, name: 'Dewi', avatar: 'D', wealthLevel: '财富 Lv.22', fanLevel: '粉丝 Lv.12', contribution: '59.630' },
    { rank: 4, name: 'Ayu', avatar: 'A', wealthLevel: '财富 Lv.20', fanLevel: '粉丝 Lv.11', contribution: '46.280' },
    { rank: 5, name: 'Lina', avatar: 'L', wealthLevel: '财富 Lv.18', fanLevel: '粉丝 Lv.10', contribution: '38.940' },
    { rank: 6, name: 'Budi', avatar: 'B', wealthLevel: '财富 Lv.17', fanLevel: '粉丝 Lv.9', contribution: '32.710' },
    { rank: 7, name: 'Tika', avatar: 'T', wealthLevel: '财富 Lv.15', fanLevel: '粉丝 Lv.8', contribution: '27.580' },
    { rank: 8, name: 'Intan', avatar: 'I', wealthLevel: '财富 Lv.14', fanLevel: '粉丝 Lv.7', contribution: '21.460' }
  ],
  fanContributionRankingPeriods: {
    week: { label: '本周', multiplier: 0.24, myRank: '#18', myContribution: '4.480' },
    month: { label: '本月', multiplier: 1, myRank: '#26', myContribution: '18.640' },
    total: { label: '累计', multiplier: 13.2, myRank: '#12', myContribution: '246.050' }
  },
  interactionNotifications: {
    recipient: [
      { type: 'follow', name: 'Dewi', avatar: 'D', userKey: 'dewi', profileType: 'host', message: '关注了你', time: '2026-08-18 09:50', unread: true },
      { id: 'budi-sari', type: 'friendRequest', name: 'Budi', avatar: 'B', userKey: 'budi', profileType: 'user', message: '申请加你为好友', time: '2026-08-17 18:22', unread: true },
      { type: 'friendRequest', name: 'Maya', avatar: 'M', userKey: 'maya', profileType: 'host', message: '申请加你为好友', time: '2026-08-16 14:30', result: '已失效' }
    ],
    sender: [
      { id: 'budi-sari', type: 'friendResult', name: 'Sari', avatar: 'S', userKey: 'sari', profileType: 'host', message: '好友申请待处理', time: '2026-08-17 18:22' },
      { type: 'friendResult', name: 'Maya', avatar: 'M', userKey: 'maya', profileType: 'host', message: '已同意你的好友申请', time: '2026-08-16 11:20', result: '已同意', unread: true },
      { type: 'friendResult', name: 'Dewi', avatar: 'D', userKey: 'dewi', profileType: 'host', message: '已拒绝你的好友申请', time: '2026-08-15 17:08', result: '已拒绝' },
      { type: 'friendResult', name: 'Ayu', avatar: 'A', userKey: 'ayu', profileType: 'host', message: '好友申请已失效', time: '2026-08-14 09:30', result: '已失效' }
    ]
  },
  liveNotifications: [
    { id: 'live-sari-0818', sessionId: 'LS2608180031', hostKey: 'sari', name: 'Sari', avatar: 'S', title: '今晚唱到你睡着', time: '2026-08-18 20:00', live: true, unread: true },
    { hostKey: 'maya', name: 'Maya', avatar: 'M', title: '周末音乐夜', time: '2026-08-16 21:00', live: false }
  ],
  systemNotifications: [
    { id: 'system-campaign', title: '系统推送', content: '独立日庆典活动已开启，完成任务可领取限定奖励。', time: '2026-08-18 12:00' },
    { id: 'join-guild-rejected', title: '入会申请未通过', content: 'Bandung Voice Agency 未通过你的申请，你可以重新申请。', time: '2026-06-01 09:20', unread: true, target: '../guild/guild-detail.html?guild=G10058&focus=2026-05-30%2011%3A06' },
    { id: 'join-platform-rejected', title: '入会申请未通过', content: '平台未通过你的申请，你可以重新提交。', time: '2026-06-26 10:08', target: '../guild/guild-detail.html?guild=G10021&focus=2026-06-24%2014%3A16' },
    { id: 'join-approved', title: '已获得主播身份', content: '你已加入 Jakarta Star Agency；直播权限开启后即可开播。', time: '2026-07-13 15:42', target: '../guild/guild-detail.html?guild=G10021' },
    { id: 'join-expired', title: '入会申请已失效', content: '申请的公会已停用，请选择其他公会重新申请。', time: '2026-06-30 11:20', unread: true, target: '../guild/guild-detail.html?guild=G10089&focus=2026-06-29%2009%3A30' },
    { id: 'leave-approved', title: '已失去主播身份', content: '你已退出公会 Jakarta Star Agency，主播身份已解除。', time: '2026-08-13 11:20', target: '../guild/guild-detail.html?guild=G10021&outcome=exit-approved&focus=2026-08-12%2010%3A30' },
    { id: 'leave-rejected', title: '退会申请未通过', content: '请查看处理结果。', time: '2026-08-09 09:30', target: '../guild/guild-detail.html?guild=G10021&focus=2026-08-08%2018%3A24' },
    { id: 'guild-removed', title: '已失去主播身份', content: '你已被公会 Bali Live Agency 移除，主播身份失效。', time: '2026-05-26 20:15', target: '../guild/guild-detail.html?guild=G10036&outcome=removed&focus=2026-05-26%2020%3A15' },
    { id: 'report-dismissed', title: '举报处理结果', content: '举报内容暂未发现可处置的违规，感谢您的反馈。', time: '2026-08-18 11:20', unread: true },
    { id: 'report-upheld', title: '举报处理结果', content: '举报成立，平台已依规处理。', time: '2026-08-17 15:40' },
    { id: 'host-warning', title: '直播违规提醒', content: '直播间存在违规，请及时调整。', time: '2026-08-04 20:10', unread: true, target: '../live/live-room-host.html?moderation=warning' },
    { id: 'host-closed', title: '直播已被关闭', content: '直播间存在违规，平台已关闭直播间。', time: '2026-08-05 21:10', target: '../host/host-center.html' },
    { id: 'host-permission-closed', title: '直播权限已关闭', content: '直播间严重违规，平台已关闭您的直播权限。', time: '2026-08-07 19:25', target: '../host/host-center.html?permission=closed' }
  ],
  guildNotifications: [
    { id: 'guild-schedule', title: '本周直播排班', content: '本周公会统一排班已发布。请在今晚 20:00 前确认可开播时段；如需调整，请联系公会管理员协调。', time: '2026-08-18 20:03', unread: true },
    { title: '月度培训回放', content: '8 月主播成长培训回放已上线。本次内容包括直播间互动节奏、粉丝维护和直播数据复盘，请在本周内完成观看。', image: 'guild-live-studio.svg', imageAlt: '主播培训直播画面', unread: false },
    { title: '8 月结算说明', content: '本月结算将按实际有效开播天数和直播收益核算。请在结算日前确认直播记录完整，如发现异常请及时提交反馈。', unread: false },
    { title: '公会活动预告', content: '周末主题直播活动将于本周六开启。符合报名条件的主播可在公会群内登记参与，活动期间的有效开播数据将纳入本月成长任务。', image: 'guild-live-stage.svg', imageAlt: '公会主题直播活动海报', unread: false }
  ],
  directConversations: [
    { key: 'sari', name: 'Sari', avatar: 'S', preview: '谢谢你的礼物，回复消息我们就是好友啦', time: '2026-08-18 19:41', unread: 1, label: '直播间私信', messages: [
      { name: 'Sari', avatar: 'S', text: '谢谢你的礼物，回复消息我们就是好友啦', time: '2026-08-18 19:41' },
      { name: 'Andi', avatar: '安', text: '好呀，晚上见。', me: true, time: '2026-08-18 19:43' }
    ] },
    { key: 'budi', name: 'Budi', avatar: 'B', preview: '明天一起看 Maya 的专场吗？', time: '2026-08-18 18:12', unread: 0, messages: [
      { name: 'Budi', avatar: 'B', text: '明天一起看 Maya 的专场吗？', time: '2026-08-18 18:12' }
    ] }
  ],
  fanGroupConversations: [
    { key: 'sari', name: 'Sari 的粉丝团', avatar: '团', preview: '群主：今晚 8 点专场，记得来！', time: '2026-08-18 20:03', unread: 9 },
    { key: 'maya', name: 'Maya 的听友会', avatar: '团', preview: 'Rina：上次的歌太好听了', time: '2026-08-18 19:52', unread: 2 }
  ],
  fanGroupLiveRoomCard: {
    live: { host: 'Sari', title: '今晚唱到你睡着', status: '直播中', action: '进入直播间', fanGroupName: 'Sari 粉丝团', fanGroupAvatar: 'S', coverAsset: 'live-room-cover.svg' },
    ended: { host: 'Sari', title: '今晚唱到你睡着', status: '已结束' }
  },
  chatComposer: {
    voice: { label: '语音', duration: '00:08' },
    image: { hint: '演示图片' }
  },
  recharge: {
    activity: { type: 'firstCharge', sort: 120, coins: '3.000', bonus: '3.000', badge: '首充特惠', price: '$1.99' },
    limited: { type: 'activity', sort: 80, coins: '1.000', bonus: '1.000', badge: '00:29:31', price: '$2.99' },
    packages: [
      { type: 'regular', sort: 100, coins: '5.000', bonus: '2.000', badge: '+40%', price: '$24.99' },
      { type: 'regular', sort: 90, coins: '10.000', bonus: '5.000', badge: '+50%', price: '$49.99' },
      { type: 'regular', sort: 80, coins: '20.000', bonus: '20.000', badge: '+100%', price: '$99.99' },
      { type: 'regular', sort: 70, coins: '40.000', bonus: '40.000', badge: '+100%', price: '$199.99' }
    ]
  },
  balanceRecords: [
    { date: '2026-08-04', type: 'recharge', amount: '+6.000', time: '10:32' }, { date: '2026-08-04', type: 'regularGift', amount: '-300', time: '09:18' }, { date: '2026-08-03', type: 'ticket', amount: '-10', time: '20:06' }, { date: '2026-08-03', type: 'rechargeRefund', amount: '-6.000', time: '14:20' }, { date: '2026-08-02', type: 'luckyReward', amount: '+50', time: '21:14' }, { date: '2026-08-02', type: 'luckyGift', amount: '-10', time: '21:13' }, { date: '2026-08-02', type: 'taskReward', amount: '+30', time: '08:00' }, { date: '2026-08-01', type: 'inviteReward', amount: '+10', time: '18:42' }, { date: '2026-08-01', type: 'customGift', amount: '-100', time: '16:20' }, { date: '2026-08-01', type: 'prop', amount: '-500', time: '12:10' }
  ],
  orderDetails: {
    income: { packageName: '首充特惠', quantity: '1', paidAt: '2026-08-04 10:32', packageCoins: '3.000', bonusCoins: '3.000', channel: 'Google Play', amount: '$1.99' },
    rechargeRefund: { packageName: '首充特惠', paidAt: '2026-08-04 10:32', packageCoins: '3.000', bonusCoins: '3.000', channel: 'Google Play', amount: '$1.99', refundAmount: '$1.99', deductedCoins: '6.000', reason: '用户通过 Google Play 退款成功', refundedAt: '2026-08-05 14:20' },
    regularGift: { productName: '星光礼物', quantity: '1', giftValue: '300', giftedAt: '2026-08-04 09:18', hostName: 'Sari', hostId: '88231008', sessionId: 'LS2608040031' },
    customGift: { productName: '音乐皇冠', quantity: '1', giftValue: '100', giftedAt: '2026-08-01 16:20', hostName: 'Maya', hostId: '88231003', sessionId: 'LS2608010021' },
    luckyGift: { productName: '单次幸运礼物', quantity: '1', giftValue: '10', giftedAt: '2026-08-02 21:13', hostName: 'Sari', hostId: '88231008', sessionId: 'LS2608020031' },
    luckyReward: { productName: '单次幸运礼物', quantity: '1', giftValue: '10', giftedAt: '2026-08-02 21:13', hostName: 'Sari', hostId: '88231008', sessionId: 'LS2608020031', rewardCoins: '50', rewardedAt: '2026-08-02 21:14' },
    taskReward: { taskType: '签到任务', rewardCoins: '30', earnedAt: '2026-08-02 08:00' },
    inviteReward: { rewardCoins: '10', earnedAt: '2026-08-01 18:42' },
    ticket: { hostName: 'Maya', roomId: '710106', sessionId: 'LS2608030026', ticketAmount: '10', purchasedAt: '2026-08-03 20:06' },
    prop: { propType: '勋章', price: '500', name: '音乐达人勋章', purchasedAt: '2026-08-01 12:10' }
  },
  hostCenter: {
    host: { name: 'Andi', level: 'Lv.12', fans: '154', status: '直播权限已开通' },
    month: { income: '18.460', fans: '+28' },
    todayMetrics: [['收益', '3.156', true], ['时长', '2h18m'], ['观众人数', '1.286'], ['涨粉', '+8']],
    monthMetrics: [['累计收益', '18.460', true], ['有效天数', '22 天'], ['观众人数', '8.462'], ['涨粉', '+28']],
    validDay: {
      incomplete: { duration: '2h18m', minutes: 138, target: '3h', targetMinutes: 180, achieved: false },
      achieved: { duration: '3h', minutes: 180, target: '3h', targetMinutes: 180, achieved: true }
    },
    latest: { date: '昨天 20:06', duration: '2小时18分', viewers: '1.286', gifts: '4.820', income: '3.156' },
    managers: [
      { name: 'Ari', id: '88231011', avatar: 'A' },
      { name: 'Dewi', id: '88231016', avatar: 'D' }
    ],
    managerCandidates: [
      { name: 'Maya', id: '88231003', avatar: 'M', wealthLevel: '财富 Lv.15', fanLevel: '粉丝 Lv.9', isFollower: true },
      { name: 'Rina', id: '88231021', avatar: 'R', wealthLevel: '财富 Lv.18', fanLevel: '粉丝 Lv.11', isFollower: true },
      { name: 'Nila', id: '88231026', avatar: 'N', wealthLevel: '财富 Lv.9', fanLevel: '粉丝 Lv.3', isFollower: true }
    ]
  },
  liveRecords: [
    { id: 'LS2608172006', date: '2026-08-17', startedAt: '2026-08-17 20:06', title: '今晚唱到你睡着', coverAsset: 'live-room-cover.svg', income: '3.156', giftIncome: '2.700', gifters: 124, roomType: '门票房', duration: '2h18m', viewers: '1.286', gifts: '4.820' },
    { id: 'LS2608151938', date: '2026-08-15', startedAt: '2026-08-15 19:38', title: '唱一首你想听的歌', coverAsset: 'live-room-cover.svg', income: '1.904', giftIncome: '1.904', gifters: 93, roomType: '普通房', duration: '1h42m', viewers: '938', gifts: '2.460' },
    { id: 'LS2608122112', date: '2026-08-12', startedAt: '2026-08-12 21:12', title: '深夜聊天局', coverAsset: 'live-room-cover.svg', income: '624', giftIncome: '624', gifters: 31, roomType: '密码房', duration: '56m', viewers: '316', gifts: '860' }
  ],
  hostFanClubSettings: {
    name: 'Sari 的粉丝团',
    requiresFollow: true,
    minimumContribution: 2000
  },
  hostFans: [
    { name: 'Rina', avatar: 'R', wealthLevel: '财富 Lv.20', outfitIcon: '♛', outfitName: '守护勋章' },
    { name: 'Maya', avatar: 'M', wealthLevel: '财富 Lv.15', outfitIcon: '♫', outfitName: '音乐达人勋章' },
    { name: 'Dewi', avatar: 'D', wealthLevel: '财富 Lv.12', outfitIcon: '✦', outfitName: '新星勋章' },
    { name: 'Lina', avatar: 'L', wealthLevel: '财富 Lv.18', outfitIcon: '♡', outfitName: '真爱粉勋章' },
    { name: 'Tika', avatar: 'T', wealthLevel: '财富 Lv.10', outfitIcon: '☼', outfitName: '活跃达人' }
  ],
  startLive: {
    roomTypeTags: ['唱歌', '聊天', '舞蹈', '才艺']
  },
  myOutfits: [
    { id: 'OUTFIT001', type: 'avatarFrame', typeName: '头像框', name: '星光头像框', status: '穿戴中', validUntil: '永久' },
    { id: 'OUTFIT002', type: 'medal', typeName: '勋章', name: '音乐达人勋章', status: '未穿戴', validUntil: '2026-12-31' },
    { id: 'OUTFIT003', type: 'bubble', typeName: '气泡', name: '简约聊天气泡', status: '未穿戴', validUntil: '2026-09-30' }
  ],
  guildPortal: {
    summary: {
      month: { label: '本月', income: '$178.360', delta: '较上月同期 +11.2%', settleable: '$146.820' },
      week: { label: '近7天', income: '$128.460', delta: '较上周 +12.8%', settleable: '$102.680' }
    },
    overview: [
      { label: '直播中（人）', value: '18', detail: '较昨日 +3' },
      { label: '达成有效天（人）', value: '48', detail: '较昨日 +5' }
    ],
    notices: [
      { title: '3 条运营消息待查看', detail: '包含平台活动和系统通知' },
      { title: '2 条入会申请待公会审核', detail: '最早申请已等待 2 小时' }
    ],
    functionGroups: [
      { title: '主播管理', items: ['入会申请', '退会申请', '主播列表'] },
      { title: '数据与收益', items: ['主播业绩', '直播记录', '违规记录', '公会业绩'] },
      { title: '运营工具', items: ['运营消息', '运营账号', '送礼记录', '虚拟金币'] },
      { title: '公会管理', items: ['公会资料', '账号设置'] }
    ],
    monthlyHostMetrics: {
      '2026-08': { startedHosts: 118, effectiveDaysMedian: 5 },
      '2026-07': { startedHosts: 116, effectiveDaysMedian: 5 }
    },
    joinApplications: [
      { id: 'U90328411', name: 'Nadia', avatar: 'N', phone: '+62 812****2048', region: 'Jakarta', appliedAt: '2026-08-10 09:42', note: '希望加入公会，并参加下月新人活动。', status: 'pending' },
      { id: 'U90328176', name: 'Bima', avatar: 'B', phone: '+62 813****6712', region: 'Bandung', appliedAt: '2026-08-10 08:16', note: '朋友推荐加入公会。', status: 'pending' },
      { id: 'U90327703', name: 'Citra', avatar: 'C', phone: '+62 857****0931', region: 'Surabaya', appliedAt: '2026-08-09 21:08', note: '朋友推荐加入。', status: 'platformPending', guildReviewedAt: '2026-08-10 08:42', reviewStage: 'guild' },
      { id: 'U90327931', name: 'Ayu', avatar: 'A', phone: '+62 812****7931', region: 'Jakarta', appliedAt: '2026-08-09 20:05', note: '希望加入公会。', status: 'invalid', reviewStage: 'guild', invalidAt: '2026-08-10 11:20', invalidReason: '申请公会已停用' },
      { id: 'U90327888', name: 'Wulan', avatar: 'W', phone: '+62 857****0888', region: 'Bandung', appliedAt: '2026-08-09 18:10', note: '希望加入公会。', status: 'invalid', guildReviewedAt: '2026-08-10 08:42', reviewStage: 'platform', invalidAt: '2026-08-10 11:20', invalidReason: '申请公会已停用' },
      { id: 'U90326542', name: 'Fajar', avatar: 'F', phone: '+62 821****7440', region: 'Medan', appliedAt: '2026-08-09 16:35', note: '申请加入公会。', status: 'approved', guildReviewedAt: '2026-08-09 18:10', platformReviewedAt: '2026-08-10 08:20', joinedAt: '2026-08-10', reviewStage: 'platform' },
      { id: 'U90324819', name: 'Lina', avatar: 'L', phone: '+62 838****5516', region: 'Jakarta', appliedAt: '2026-08-08 14:12', note: '申请加入公会。', status: 'rejected', guildReviewedAt: '2026-08-09 11:04', reviewStage: 'guild', applicationVoided: true, rejectionReason: '认证材料信息不完整' },
      { id: 'U90324102', name: 'Yuni', avatar: 'Y', phone: '+62 812****4102', region: 'Surabaya', appliedAt: '2026-08-07 10:20', note: '申请加入公会。', status: 'rejected', guildReviewedAt: '2026-08-07 15:30', platformReviewedAt: '2026-08-08 09:16', reviewStage: 'platform', applicationVoided: true, rejectionReason: '身份资料未通过平台校验' }
    ],
    leaveApplications: [
      { id: 'H102938', name: 'Sari', avatar: 'S', joinedAt: '2026-02-06', appliedAt: '2026-08-10 10:06', reason: '个人原因，暂时不再参与公会活动。', unsettled: '$0', live: true, status: 'pending' },
      { id: 'H102954', name: 'Dewi', avatar: 'D', joinedAt: '2026-03-18', appliedAt: '2026-08-10 09:35', reason: '计划调整直播方向。', unsettled: '$286.40', live: true, status: 'pending' },
      { id: 'H103006', name: 'Maya', avatar: 'M', joinedAt: '2026-04-09', appliedAt: '2026-08-09 19:42', reason: '工作安排变更。', unsettled: '$0', live: false, status: 'pending' },
      { id: 'H103007', name: 'Putri', avatar: 'P', joinedAt: '2026-04-08', appliedAt: '2026-08-09 11:30', reason: '直播计划调整。', unsettled: '$0', live: false, status: 'invalid', handledAt: '2026-08-10 11:20', invalidReason: '主播已被公会移除' },
      { id: 'H102711', name: 'Nadia', avatar: 'N', joinedAt: '2026-01-08', appliedAt: '2026-08-08 12:16', reason: '个人原因。', unsettled: '$0', live: false, status: 'approved', handledAt: '2026-08-09 09:10' }
    ],
    guildHosts: [
      { id: 'H102938', name: 'Sari', avatar: 'S', followerCount: 18600, live: true, category: '唱歌', duration: '28.6 h', income: '$18.620', viewers: '86.420', joinedAt: '2026-02-06', platformPermission: true, guildPermission: true },
      { id: 'H102954', name: 'Dewi', avatar: 'D', followerCount: 12400, live: true, category: '聊天', duration: '24.8 h', income: '$15.840', viewers: '72.180', joinedAt: '2026-03-18', platformPermission: true, guildPermission: true },
      { id: 'H103006', name: 'Maya', avatar: 'M', followerCount: 9800, live: false, category: '才艺', duration: '22.3 h', income: '$13.260', viewers: '64.950', joinedAt: '2026-04-09', platformPermission: true, guildPermission: true },
      { id: 'H103121', name: 'Ayu', avatar: 'A', followerCount: 3200, live: true, category: '舞蹈', duration: '18.6 h', income: '$9.840', viewers: '48.620', joinedAt: '2026-06-11', platformPermission: true, guildPermission: true },
      { id: 'H103208', name: 'Intan', avatar: 'I', followerCount: 2400, live: false, category: '舞蹈', duration: '16.2 h', income: '$8.560', viewers: '39.180', joinedAt: '2026-07-03', platformPermission: true, guildPermission: true },
      { id: 'U90326542', name: 'Fajar', avatar: 'F', followerCount: 0, live: false, category: '日常', duration: '0 h', income: '$0', viewers: '0', joinedAt: '2026-08-10', platformPermission: false, guildPermission: true }
    ],
    formerGuildHosts: [
      { id: 'H102711', name: 'Nadia', avatar: 'N', level: 'Lv.8', income: '$7.240', joinedAt: '2026-01-08', departedAt: '2026-08-09 09:10', followerCount: 1540, followerCountAtDeparture: 1286, live: false, platformPermission: true, guildPermission: false },
      { id: 'H102682', name: 'Putri', avatar: 'P', level: 'Lv.7', income: '$5.680', joinedAt: '2025-12-16', departedAt: '2026-08-12 23:00', followerCount: 1120, followerCountAtDeparture: 974, live: false, platformPermission: true, guildPermission: false },
      { id: 'H102645', name: 'Lala', avatar: 'L', level: 'Lv.6', income: '$3.960', joinedAt: '2025-11-28', departedAt: '2026-08-14 23:00', followerCount: 830, followerCountAtDeparture: 642, live: false, platformPermission: true, guildPermission: false }
    ]
  }
};

(() => {
  const extraHostNames = ['Nadia', 'Putri', 'Intan', 'Lala', 'Rani', 'Sinta', 'Citra', 'Wulan', 'Farah', 'Nisa', 'Melati', 'Vina', 'Yuni', 'Gita', 'Salsa', 'Tania', 'Alya', 'Nora', 'Dara', 'Kirana', 'Lestari', 'Mira', 'Nita', 'Rosa', 'Sariyah', 'Dinda'];
  const extraUserNames = ['Nadia', 'Putri', 'Intan', 'Arif', 'Citra', 'Fajar', 'Rani', 'Sinta', 'Bayu', 'Bima', 'Nila', 'Wulan', 'Dimas', 'Nisa', 'Rio', 'Farah', 'Joko', 'Lestari', 'Kevin', 'Melati', 'Reza', 'Salsa', 'Vina', 'Yuni', 'Gita', 'Hendra'];
  const formatValue = (value) => Math.round(value).toLocaleString('id-ID');
  const hostPeriods = { day: [8210, 240, 6100, 76], week: [39200, 1050, 31.2, 418], month: [155200, 4200, 112.8, 1520] };
  const contributionPeriods = { day: [14750, 390], week: [68200, 1900], month: [270800, 8200] };

  extraHostNames.forEach((name, index) => {
    const hostKey = `ranking-host-${index + 5}`;
    window.LUMA_MOCK.hostProfiles[hostKey] = {
      key: hostKey, name, avatar: name.slice(0, 1).toUpperCase(), gender: '女', age: 20 + index % 8,
      description: '分享直播里的每一次相遇。', hostLevel: `Lv.${Math.max(3, 15 - Math.floor(index / 3))}`, wealthLevel: `Lv.${Math.max(6, 20 - Math.floor(index / 2))}`,
      followers: `${Math.max(1.2, 8.6 - index * 0.22).toFixed(1)}K`, following: String(36 + index), viewers: `${Math.max(2.4, 18.2 - index * 0.44).toFixed(1)}K`, sent: formatValue(2680 - index * 62),
      fanClubName: `${name} 的粉丝团`, fanClubLevel: `Lv.${Math.max(1, 6 - Math.floor(index / 5))}`, fanClubMemberCount: String(64 + index * 7), giftKindsReceived: 4, giftKindsTotal: 45, giftTotal: formatValue(1860 - index * 28),
      gifts: [], contributionLeaders: ['R', 'M', 'D'], isFriend: false, live: index % 3 !== 0
    };
  });

  Object.entries(hostPeriods).forEach(([period, values]) => {
    extraHostNames.forEach((name, index) => {
      const rank = index + 5;
      const received = values[0] - index * values[1];
      window.LUMA_MOCK.platformHostRanking[period].push({
        rank, hostKey: `ranking-host-${rank}`, name, avatar: name.slice(0, 1).toUpperCase(), level: `主播 Lv.${Math.max(3, 15 - Math.floor(index / 3))}`,
        received: formatValue(received), viewers: `${Math.max(1.1, values[2] - index * (period === 'day' ? 0.18 : period === 'week' ? 0.92 : 3.6)).toFixed(1)}K`, followers: `+${formatValue(Math.max(12, values[3] - index * (period === 'day' ? 2 : period === 'week' ? 13 : 48)))}`
      });
    });
  });

  Object.entries(contributionPeriods).forEach(([period, values]) => {
    extraUserNames.forEach((name, index) => {
      window.LUMA_MOCK.platformContributionRanking[period].push({
        rank: index + 5, name, avatar: name.slice(0, 1).toUpperCase(), wealthLevel: `财富 Lv.${Math.max(4, 20 - Math.floor(index / 2))}`,
        contribution: formatValue(values[0] - index * values[1])
      });
    });
  });
})();

// 等级配置示例数据；数值单位为金币，具体计算口径待确认。
LUMA_MOCK.levelConfigs = {
  host: { title: '主播等级', valueLabel: '收益数值（金币）', description: '主播等级按主播累计获得的分成前收益金币衡量（不含运营号金币）。', rows: [{ level: 1, value: 0, badgeImage: '' }, { level: 2, value: 1000, badgeImage: '' }, { level: 3, value: 5000, badgeImage: '' }, { level: 4, value: 20000, badgeImage: '' }, { level: 5, value: 100000, badgeImage: '' }] },
  wealth: { title: '财富等级', valueLabel: '送礼贡献（金币）', description: '财富等级按用户向所有主播累计送礼的金币贡献衡量。', rows: [{ level: 1, value: 0, badgeImage: '' }, { level: 2, value: 2000, badgeImage: '' }, { level: 3, value: 10000, badgeImage: '' }, { level: 4, value: 50000, badgeImage: '' }, { level: 5, value: 200000, badgeImage: '' }] },
  fan: { title: '粉丝等级', valueLabel: '对主播送礼贡献（金币）', description: '粉丝等级按用户对单个主播累计送礼的金币贡献衡量，不同主播分别计算。', rows: [{ level: 1, value: 0, badgeImage: '' }, { level: 2, value: 100, badgeImage: '' }, { level: 3, value: 500, badgeImage: '' }, { level: 4, value: 2000, badgeImage: '' }, { level: 5, value: 10000, badgeImage: '' }] },
  fanClub: { title: '粉丝团等级', valueLabel: '粉丝团累计收礼（金币）', description: '粉丝团等级按该粉丝团累计收到的礼物金币数值衡量（不含运营号金币）。', rows: [{ level: 1, value: 0, badgeImage: '' }, { level: 2, value: 5000, badgeImage: '' }, { level: 3, value: 30000, badgeImage: '' }, { level: 4, value: 100000, badgeImage: '' }, { level: 5, value: 500000, badgeImage: '' }] }
};
