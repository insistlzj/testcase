import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',script=family+'/complete-current-admin-rtp-recalculation.mjs';
await verifyMainBasis(process.cwd(),'liveshow-proto');
function calculation(r,proof,paid,result){
 const at=proof.findIndex(e=>e.原文.includes('Σ（奖励金币'));if(at<0)throw Error('当前公式证据缺失');
 return {公式:'Σ（奖励金币×中奖概率）÷单次消耗×100%，超过一位小数向上取整至一位小数',数据范围:'当前L1两个奖励档位，单次消耗3金币；概率合计100%，不使用实际开奖样本估算理论RTP',结果单位:'%',证据:[r.来源.length+at],变量:[['award',1,'非零奖励档金币','金币'],['probability',paid/100,'非零档当前概率','比例'],['cost',3,'每次开奖礼物价值','金币'],['scale',100,'转成百分数','百分数换算'],['precision',1,'规则规定的一位小数','小数位']].map(([名称,数值,业务含义,单位])=>({名称,数值,业务含义,单位})),表达式:{运算:'ceil',参数:[{运算:'*',参数:[{运算:'/',参数:[{运算:'*',参数:[{变量:'award'},{变量:'probability'}]},{变量:'cost'}]},{变量:'scale'}]},{变量:'precision'}]},最终值:result};
}
function author(r,page){
 if(r.规则标识!=='BR-438E35ACCE46AA')return [];
 const proof=currentPageEvidence(['admin-lucky-gift-detail.html']);
 const base=['平台管理员P1本人正常登录，具备幸运礼物配置权限；当前中文，当前在L1(ID8001)的幸运礼物配置详情，未有其他账号并发修改','L1四语名称和图标合法，单次消耗3金币，开奖次数1；当前只有0金币与1金币两个不同奖励档位，1金币概率33%，0金币概率67%，合计100%；当前RTP为11%，本条不赠送礼物或执行钱包结算'];
 return [[34,66,'11.4'],[50,50,'16.7'],[0,100,'0']].map(([paid,zero,result])=>({执行角色:'平台管理员P1本人',目标端:'管理后台',页面:['admin-lucky-gift-detail.html'],入口:page.file,验证子项:'修改概率'+paid+'实时重算RTP',场景:'验证修改奖励概率后在保存前实时更新理论RTP',用例类型:'逻辑校验',入口证据:proof,用例契约:{前置条件:base,操作步骤:['输入1金币奖励档的中奖概率'+paid+'%','输入0金币奖励档的中奖概率'+zero+'%','查看当前RTP，暂不点击保存'],预期结果:['当前RTP计算结果='+result+'%']},计算:calculation(r,proof,paid,Number(result))}));
}
console.log(JSON.stringify(await publishSourceContracts(family+'/admin',author,script)));
