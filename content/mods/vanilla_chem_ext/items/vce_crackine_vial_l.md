---
item_id: 'vce_crackine_vial_l'
mod: 'vanilla_chem_ext'
usage:
  - type: 'craft'
    text: '在化学制剂成型机里选「一大瓶快克因」,原料容器里要有 1000 微升完全干燥的盐酸快克粉;四倍于小瓶的投料量,出的是占 1×2 格的大瓶。'
    source: '据 Crackine.cs:15-19,54,57-71,101-104;zh.csv:196'
  - type: 'sell'
    text: '同样是药用级回头客的目标:纯度 90% 以上卖出后,次日来的回头客会把一小瓶和一大瓶都列进购买清单;大瓶单价 108,是同一批回头客生意里客单价最高的一档。'
    source: '据 CrackineRegulars.cs:20-52,100-110;Crackine.cs:17,103'
  - type: 'limit'
    text: '带 NARCOTIC/SUBSTANCE 品类与违禁等级 2,消费强度 3;大瓶只改变容量与价格,成瘾性和违禁等级与小瓶相同。'
    source: '据 Crackine.cs:11-27,101-118'
sources:
  - source: '化学制剂成型机'
    detail: '由盐酸快克粉压成,1000 微升干粉出一大瓶;粉里残留水分时无法成型。(据 Crackine.cs:54,101-104;zh.csv:177,191-196)'
related:
  - 'vce_crackine_vial'
  - 'vce_xinke_leaf'
  - 'vce.crackine_notes'
  - 'vce_hplc'
notes: '价格 108,占 1×2;NARCOTIC/SUBSTANCE;违禁等级 2,消费强度 3;成型要求干粉 1000 微升,正好是小瓶的四倍。(据 Crackine.cs:15-27,101-124)'
---
