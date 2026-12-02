---
item_id: 'vce_crackine_vial'
mod: 'vanilla_chem_ext'
usage:
  - type: 'craft'
    text: '在化学制剂成型机里选「一小瓶快克因」,原料容器里要有 250 微升完全干燥的盐酸快克粉;还有水或粉不够都出不来,成型后可再用成分光谱仪查纯度。'
    source: '据 Crackine.cs:19,53,57-71,96-99;zh.csv:196'
  - type: 'sell'
    text: '纯度 90% 以上的快克因卖给个人自用顾客(游客不算)后,次日会来一名回头客,只买一小瓶或一大瓶快克因;预算取 50 + 天数/5 与成交价×3 的较大值,连续每天卖就每天乘 1.25,封顶 2000。'
    source: '据 CrackineRegulars.cs:6-10,20-52,88-110'
  - type: 'limit'
    text: '带 NARCOTIC/SUBSTANCE 品类与违禁等级 2,消费强度 3;属于违禁品,不能当普通食品或药品正常上架。'
    source: '据 Crackine.cs:25-27,115-118'
sources:
  - source: '化学制剂成型机'
    detail: '由新柯叶提纯出的盐酸快克粉压成,250 微升干粉出一小瓶;提纯流程见快克因笔记,粉必须完全干燥。(据 Crackine.cs:53,96-99;zh.csv:174-176,191-196)'
related:
  - 'vce_crackine_vial_l'
  - 'vce_xinke_leaf'
  - 'vce.crackine_notes'
  - 'vce_hplc'
notes: '价格 27,占 1×1;NARCOTIC/SUBSTANCE;违禁等级 2,消费强度 3;成型要求干粉 250 微升。(据 Crackine.cs:19-27,96-124)'
---
