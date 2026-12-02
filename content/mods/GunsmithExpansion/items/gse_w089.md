---
item_id: 'gse_w089'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'order'
    text: '雇佣兵的“外环打猎”定制单要狩猎步枪或杠杆步枪、精准度至少 59，这把精准度 65，达标，可以交单。'
    source: '据 CustomerTypes.cs:31-46 与 gse_manual_zh 第 7 章第 6 节'
  - type: 'mod'
    text: '有导轨、枪口两个槽位，可装《枪械目录》列出的 1 至 4、6、10、11、25 号配件。'
    source: '据 Fittings.cs:871-873 与 gse_catalog_zh 第 3 章'
  - type: 'repair'
    text: '带故障时用放大镜查表面、便携式 X 射线扫描仪查内部，再按故障拖工具或材料修；能装配件，带优化要求的修枪顾客会带它来。'
    source: '据 Repair.cs:209-331 与 RepairOrders.cs:275-286'
sources:
  - source: '卖枪的上层区公民'
    detail: '把重型枪械霓虹灯牌放进展示柜，有 25% 招来卖枪的上层区公民；他带一、二级的枪，二级 47 个型号各占 1.2%。'
    probability: '上层区公民来卖枪时每个二级型号 1.2%'
  - source: '林肯军火行'
    detail: '好感度 Lv.1 起出售二级枪，要 II 级武器许可证；每天每种 1 把。'
  - source: '退休枪匠的枪械箱'
    detail: '订枪械箱并选“杠杆步枪”，箱里的枪等级等于店里最高的武器许可证，没有故障。'
related:
  - 'gse_w061'
  - 'gse_w139'
  - 'gse_w018'
  - 'gse_w090'
notes: '全威力步枪弹，占 12×3 格；可修复度 60，导轨与枪口两个槽，人机工效只有 12。'
---
