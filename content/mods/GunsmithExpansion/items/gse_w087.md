---
item_id: 'gse_w087'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'order'
    text: '特级佣兵的三级中间威力/全威力步枪单要求可靠性 66、后坐力控制 45，这把是 71 与 81；特警的三级步枪单要求合法、可靠性 66，它也过线。两类都要 III 级许可证，特警另要治安部声望 30。'
    source: '据 NewCustomers.cs:61-121 与 gse_manual_zh 第 7 章第 6 节'
  - type: 'repair'
    text: '带故障时用放大镜查表面、便携式 X 射线扫描仪查内部，再按故障拖工具或材料修；它不是老式与古董，6 种故障都可能出。'
    source: '据 Faults.cs:19-27 与 Repair.cs:209-331'
  - type: 'limit'
    text: '《枪械目录》给它 3 个特殊槽位，但“能装的配件”标为“无”，实际一件也装不上；带优化要求的修枪顾客不会带它。'
    source: '据 gse_catalog_zh 第 3 章 与 RepairOrders.cs:275-286'
sources:
  - source: '来卖枪的特级佣兵与特警'
    detail: 'III 级许可证摆在展示柜时，来卖枪的雇佣兵有 9.4% 是特级佣兵、9.4% 是特警，只带三级枪；三级 41 个型号各占 2.4%，特警另要治安部声望 30。'
    probability: '特级佣兵或特警来卖枪时每个三级型号 2.4%'
  - source: '林肯军火行'
    detail: '好感度 Lv.2 起出售三级枪，要 III 级武器许可证；每天每种 1 把，成色良好与极佳各半。'
  - source: '退休枪匠的枪械箱'
    detail: '订枪械箱并选“全威力步枪”，箱里的枪等级等于店里最高的武器许可证，没有故障。'
related:
  - 'gse_w002'
  - 'gse_w049'
  - 'gse_w079'
  - 'gse_w117'
notes: '全威力步枪弹，占 11×3 格；可修复度 45；特殊槽位 3 个但配件表为“无”，实际装不上配件。'
---
