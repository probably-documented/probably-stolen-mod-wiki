---
item_id: 'gse_w091'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'sell'
    text: '三级管制的机枪，III 级许可证摆在展示柜时对应上层区公民的买枪客源；放进展示柜或枪柜后也计入武器类货值，吸引来看货的买家。'
    source: '据 gse_manual_zh 第 2、8、10 章'
  - type: 'print'
    text: '可用三级空白 3D 打印机芯片测绘，店里要有便携式 X 射线扫描仪；打印要金属打印模组、计算机数控模组与一个提高品质的模组，金属锭用高纯度以上。'
    source: '据 gse_manual_zh 第 5 章'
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
    detail: '订枪械箱并选“机枪”，箱里的枪等级等于店里最高的武器许可证，没有故障。'
related:
  - 'gse_w047'
  - 'gse_w053'
  - 'gse_w064'
  - 'gse_w133'
notes: '全威力步枪弹，占 13×3 格；可修复度 35，是这批里翻新成功率最低的一档；特殊槽位 3 个但配件表为“无”。'
---
