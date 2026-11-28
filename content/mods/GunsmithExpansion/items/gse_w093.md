---
item_id: 'gse_w093'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'sell'
    text: '二级霰弹枪，II 级许可证摆在展示柜时对应雇佣兵的买枪客源；放进展示柜或枪柜后也计入武器类货值，吸引自卫爱好者与私人安保承包商。'
    source: '据 gse_manual_zh 第 2、8、10 章'
  - type: 'mod'
    text: '有枪托、导轨两个槽位，可装《枪械目录》列出的 1 至 10、53 至 55、57 号配件。'
    source: '据 Fittings.cs:879-881 与 gse_catalog_zh 第 3 章'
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
    detail: '订枪械箱并选“霰弹枪”，箱里的枪等级等于店里最高的武器许可证，没有故障。'
related:
  - 'gse_w008'
  - 'gse_w044'
  - 'gse_w073'
  - 'gse_w134'
notes: '12 号口径，占 10×2 格；可修复度 40，只有枪托与导轨两个槽，没有枪口、弹匣、下挂槽。'
---
