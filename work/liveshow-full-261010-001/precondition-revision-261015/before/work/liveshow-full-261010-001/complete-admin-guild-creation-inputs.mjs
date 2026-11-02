import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='admin-guild-detail.html')return [];
 const out=[],base=['平台管理员A1正常登录且有新建公会权限；隔离测试数据中原公会列表仅有G1(ID3001)，其管理账号Chief123','待新建公会名称“新公会甲”、公会长昵称“新会长甲”、管理账号ChiefNew234均未使用；准备有效Logo图片“公会Logo甲.png”；当前服务和网络正常，没有并发创建'];
 const add=(point,changed,value,password='New1234!')=>out.push({执行角色:'平台管理员',目标端:'管理后台',入口:page.file,验证子项:point,场景:`验证新建公会表单在${point}条件下保留原公会列表`,用例类型:'异常用例',用例契约:{前置条件:base,操作步骤:['进入公会列表','点击新建公会入口',changed==='名称'?'清空公会名称输入框':'输入公会名称新公会甲',changed==='Logo'?'清空公会Logo选择':'选择Logo文件公会Logo甲.png',changed==='公会长'?'清空公会长昵称输入框':'输入公会长昵称新会长甲',changed==='账号'?value?'输入管理账号'+value:'清空管理账号输入框':'输入管理账号ChiefNew234',changed==='密码'&&value===null?'清空初始密码输入框':`输入初始密码${changed==='密码'?value:password}`,'点击新建公会表单保存按钮','进入公会列表','选择全部状态','清空公会查询条件','点击查询按钮','查看当前全部公会记录'],预期结果:['公会列表仍仅包含原公会ID3001']},入口证据:extraction.规则.filter(x=>x.页面[0]==='admin-guild-list.html'&&x.条款==='新建 -> 详情编辑态').flatMap(x=>x.来源)});
 if(r.条款==='名称和 Logo 必填'){add('公会名称为空不创建','名称',null);add('公会Logo为空不创建','Logo',null);}
 if(r.条款==='新建必填'){add('新建公会长昵称为空不创建','公会长',null);add('新建管理账号为空不创建','账号',null);}
 if(r.条款==='管理账号全局唯一')add('新建公会管理账号重复不创建','账号','Chief123');
 if(r.条款==='仅新建必填，须为 8-20 位，至少包含字母、数字、符号中的 2 种')for(const [point,value] of [['初始密码为空不创建',null],['初始密码七位不创建','Ab12345'],['初始密码二十一位不创建','Ab1234567890123456789'],['初始密码仅数字不创建','12345678'],['初始密码仅字母不创建','abcdefgh'],['初始密码仅符号不创建','!!!!!!!!']])add(point,'密码',value);
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-admin-guild-creation-inputs.mjs`)}));
