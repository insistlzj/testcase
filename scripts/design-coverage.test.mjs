import test from 'node:test';
import assert from 'node:assert/strict';
import {validateDesignCoverage,pendingDesignHash} from './design-coverage.mjs';
import {fingerprint,requirementBranchHash} from './requirement-traceability.mjs';
import {summarizeBatchCoverage} from './validate-testcase-delivery.mjs';

function fixture(){
 const unit={标识:'U1',路径:'demo/MainBasis/统一需求文档.md',行:1,原文:'发币重试不得重复'},units=[unit],sha='a'.repeat(64);
 const d={场景标识:'PREP-1',目标端:'公会App',环境准备状态:'待准备',可生成正式用例:false,
  前置条件:['原余额30，剩余额度至少20'],操作步骤:['提交20金币，延迟响应','查询原编号后同次重试'],预期结果:['余额50金币'],
  执行角色:'公会长',页面:'detail.html',验证子项:'重复发币',优先级:'P1',优先级依据:'重复入账导致资产错误',
  外部配合:'测试准备人员控制延迟',控制时点:'已受理之后',观察要求:'查询原编号及账号余额',准备能力:'待接入原编号查询和延迟工具',恢复要求:'解除延迟并核对原操作终态',
  来源:[{来源标识:'U1',路径:unit.路径,行:1,原文:unit.原文,SHA256:sha}],关联来源行:[1],条件必要性:['原30加20才能复算50']};
 d.设计复核={状态:'已复核',说明:'原编号重试，余额只增加20；延迟控制待接入',内容SHA256:pendingDesignHash(d)};
 const row={来源标识:'U1',状态:'未覆盖',分支:[{标识:'PREP-1-1',状态:'未覆盖',生成状态:'生成待准备'}],
  分支基线:[{标识:'PREP-1-1',执行角色:d.执行角色,目标端:d.目标端,入口:'pages/detail.html',用例契约:{前置条件:d.前置条件,操作步骤:d.操作步骤,预期结果:d.预期结果},尚缺内容:['执行准备']}],结果基线:[]};
 row.分支基线锁定SHA256=requirementBranchHash(unit,row);
 return {units,coverage:{来源指纹:fingerprint(units),逐项:[row],状态转换处理:[]},semantic:{生成待准备:[{可生成正式用例:false,候选设计:{子场景:[d]}}]},opts:{targetEnd:'公会App',mainBasisHash:sha}};
}
const check=f=>validateDesignCoverage(f.units,f.coverage,f.semantic,f.opts);
test('完整设计校验不把环境待准备提升成可执行覆盖',()=>{
 const f=fixture(),before=JSON.stringify(f),result=check(f);assert.equal(result.生成遗漏数,0);assert.equal(result.待准备设计数,1);assert.equal(result.执行准备完成,false);assert.equal(JSON.stringify(f),before);
 const ends=[{端名:'公会App',需求覆盖:{交付性质:'部分覆盖',未完成项:[{状态:'未覆盖'}]},设计覆盖:result}];
 assert.equal(summarizeBatchCoverage({交付要求:'完整设计覆盖'},ends).交付要求满足,true);
 assert.equal(summarizeBatchCoverage({交付要求:'完整覆盖'},ends).交付要求满足,false);
 assert.equal(summarizeBatchCoverage({交付要求:'完整设计覆盖'},[{端名:'公会App',需求覆盖:ends[0].需求覆盖}]).交付要求满足,false);
});
test('遗漏设计、错来源、修改后未复核、业务待确认和未映射转换均阻断设计交付',()=>{
 for(const mutate of [
  f=>{f.semantic.生成待准备[0].候选设计.子场景=[]},
  f=>{f.semantic.生成待准备[0].候选设计.子场景[0].预期结果=['余额70金币']},
  f=>{f.coverage.逐项[0].状态='待确认'},
  f=>{f.coverage.逐项[0].分支[0].生成状态='生成待复核'},
  f=>{f.coverage.状态转换处理=[{状态:'未覆盖'}]},
  f=>{f.coverage.逐项=[]},
  f=>{const d=f.semantic.生成待准备[0].候选设计.子场景[0];d.来源[0].SHA256='b'.repeat(64);d.设计复核.内容SHA256=pendingDesignHash(d)},
  f=>{const d=f.semantic.生成待准备[0].候选设计.子场景[0];d.前置条件=['另一状态'];d.设计复核.内容SHA256=pendingDesignHash(d)}
 ]){const f=fixture();mutate(f);assert.throws(()=>check(f));}
});
