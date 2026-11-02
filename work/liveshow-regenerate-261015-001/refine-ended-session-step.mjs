import {refineContracts} from './refine-source-contracts.mjs';
console.log(await refineContracts('guild',p=>{
 if(p.验证子项!=='已结束场次的消费记录保留')return;
 p.用例契约.操作步骤=p.用例契约.操作步骤.map(s=>s==='按已记录的U1赠送时间与礼物G定位该笔成功赠送'?'查看与已记录的U1赠送时间及礼物G对应的成功赠送记录':s);
 return p.说明+' 操作措辞复核：通过已记录赠送时间及礼物名称查看对应记录，未新增搜索或定位控件。';
}));
