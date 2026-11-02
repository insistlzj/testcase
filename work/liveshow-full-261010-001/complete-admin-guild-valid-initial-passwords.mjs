import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='admin-guild-detail.html'||r.条款!=='仅新建必填，须为 8-20 位，至少包含字母、数字、符号中的 2 种')return [];
 return [['八位字母数字','Ab123456'],['二十位字母数字','Ab123456789012345678'],['八位字母符号','Abcdef!!'],['八位数字符号','123456!!'],['三类字符','New1234!']].map(([kind,password])=>({执行角色:'平台管理员',目标端:'管理后台',入口:page.file,验证子项:`新建公会${kind}初始密码可保存`,场景:`验证新建公会使用${kind}初始密码时合法表单创建结果`,用例类型:'边界用例',用例契约:{前置条件:['平台管理员A1正常登录且具备新建公会权限；原公会列表仅有G1(ID3001)，没有并发创建','公会名称“新公会甲”、公会长昵称“新会长甲”及管理账号ChiefNew234尚未使用；准备有效Logo图片“公会Logo甲.png”，公会简介输入“新公会介绍”','本次创建服务和网络正常，测试服务处理合法表单成功；点击保存前尚未创建本条新公会'],操作步骤:['进入公会列表','点击新建公会入口','输入公会名称新公会甲','选择Logo文件公会Logo甲.png','输入公会简介新公会介绍','输入公会长昵称新会长甲','输入管理账号ChiefNew234',`输入初始密码${password}`,'点击新建公会表单保存按钮','进入公会列表','选择全部状态','输入公会名称新公会甲','点击查询按钮','查看公会查询结果'],预期结果:['公会列表包含新创建的“新公会甲”']},入口证据:extraction.规则.filter(x=>x.页面[0]==='admin-guild-detail.html'&&/必填|全局唯一/.test(x.条款)||x.页面[0]==='admin-guild-list.html'&&/新建|公会信息/.test(x.字段+' '+x.条款)).flatMap(x=>x.来源)}));
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-admin-guild-valid-initial-passwords.mjs`)}));
