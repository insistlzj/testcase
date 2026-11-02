import assert from 'node:assert/strict';
import {fingerprint, requirementBranchHash} from './requirement-traceability.mjs';

export function pendingDesignHash(design) {
  const {设计复核, ...body}=design;
  return fingerprint(body);
}

// Design completion is separate from executable coverage. Never promote the latter here.
export function validateDesignCoverage(units, coverage, semantic, {targetEnd, mainBasisHash}) {
  assert.equal(coverage.来源指纹,fingerprint(units),'设计覆盖来源版本不一致');
  assert.equal(coverage.逐项.length,units.length,'设计覆盖丢失来源');
  const byUnit=new Map(units.map(u=>[u.标识,u])), rows=new Set(), designs=new Map(), bindings=new Map(), used=new Set();
  for(const group of semantic.生成待准备||[]){
    assert.equal(group.可生成正式用例,false,'待准备组不能作为可执行用例');
    assert(group.候选设计?.子场景?.length,'待准备组尚未拆出具体设计');
    for(const d of group.候选设计.子场景){
      assert(d.场景标识 && !designs.has(d.场景标识),'设计编号重复或缺失');
      assert.equal(d.目标端,targetEnd,'待准备设计跨端');
      assert.equal(d.环境准备状态,'待准备','不得将缺少环境写成已具备');
      assert.equal(d.可生成正式用例,false,'待准备设计不能冒充可执行用例');
      for(const key of ['前置条件','操作步骤','预期结果'])assert(d[key]?.length && d[key].every(s=>typeof s==='string'&&s.trim()),'设计缺少'+key);
      assert.equal(d.预期结果.length,1,'设计必须有单一预期');
      for(const key of ['执行角色','页面','验证子项','优先级依据','外部配合','控制时点','观察要求','准备能力','恢复要求'])assert(typeof d[key]==='string'&&d[key].trim(),'设计缺少'+key);
      assert(['P0','P1','P2','P3','P4'].includes(d.优先级),'设计优先级缺失');
      assert(d.来源?.length,'设计缺少当前来源');
      assert(d.设计复核?.状态==='已复核'&&d.设计复核.说明?.trim()&&d.设计复核.内容SHA256===pendingDesignHash(d),'设计语义复核缺失或失效');
      assert(d.条件必要性?.length===d.前置条件.length&&d.条件必要性.every(s=>typeof s==='string'&&s.trim()),'设计前置必要性未复核');
      for(const source of d.来源){
        const u=byUnit.get(source.来源标识);
        assert(u && !u.风险 && u.路径.endsWith('/统一需求文档.md') && source.SHA256===mainBasisHash
          && source.原文===u.原文 && source.行===u.行 && source.路径===u.路径,'待准备设计引用过期、错误或非业务来源');
      }
      const lines=d.来源.map(s=>s.行).sort((a,b)=>a-b);
      assert.deepEqual(lines,[...d.关联来源行].sort((a,b)=>a-b),'设计来源与分支绑定不一致');
      for(const source of d.来源){
        const key=d.场景标识+'-'+source.行;
        assert(!bindings.has(key),'设计分支绑定重复');
        bindings.set(key,{d,source});
      }
      designs.set(d.场景标识,d);
    }
  }
  let readyBranches=0, pendingBranches=0;
  for(const row of coverage.逐项){
    const unit=byUnit.get(row.来源标识);
    assert(unit&&!rows.has(row.来源标识),'设计覆盖来源重复或无效');rows.add(row.来源标识);
    if(row.状态==='不适用')continue; // Existing delivery validation checks the exclusion proof.
    assert(row.状态!=='待确认','业务决定未确认，不能完整设计交付');
    assert(row.分支?.length,'存在尚未拆分的来源');
    assert.equal(row.分支基线锁定SHA256,requirementBranchHash(unit,row),'设计分支基线未锁定');
    for(const branch of row.分支){
      if(branch.状态==='已设计'){readyBranches++;continue;}
      assert(branch.状态==='未覆盖'&&branch.生成状态==='生成待准备','仍有非环境原因的生成缺口');
      const match=bindings.get(branch.标识),baseline=row.分支基线.find(b=>b.标识===branch.标识);
      assert(match&&baseline&&match.source.来源标识===row.来源标识,'未覆盖分支没有对应完整设计');
      for(const field of ['前置条件','操作步骤','预期结果'])assert.deepEqual(baseline.用例契约[field],match.d[field],'设计与独立需求分支不一致：'+field);
      assert.equal(baseline.执行角色,match.d.执行角色,'设计角色与分支不一致');
      assert.equal(baseline.目标端,targetEnd,'设计分支跨端');
      assert(baseline.入口?.endsWith('/'+match.d.页面),'设计入口与分支不一致');
      assert.deepEqual(baseline.尚缺内容,['执行准备'],'设计内容仍未完成');
      used.add(branch.标识);pendingBranches++;
    }
  }
  assert.equal(used.size,bindings.size,'存在未绑定到覆盖基线的设计或多余来源');
  assert((coverage.状态转换处理||[]).every(p=>p.状态==='已映射'),'存在未设计的状态转换');
  return {状态:'通过',交付性质:'完整设计覆盖',待准备设计数:designs.size,待准备分支数:pendingBranches,
    已具备设计分支数:readyBranches,生成遗漏数:0,执行准备完成:pendingBranches===0,
    设计集合SHA256:fingerprint([...designs.values()]),说明:'设计已覆盖；环境待准备不计可执行覆盖，未测不表示已通过测试'};
}
