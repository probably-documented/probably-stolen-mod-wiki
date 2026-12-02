---
item_id: 'gse_w082'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'order'
    text: '帮派成员的定制单只要二级冲锋枪，要求火力 78、人机工效 17；这把火力 87、工效 48，两项都过线，可以拿来交单。'
    source: '据 NewCustomers.cs:31-60 与 gse_manual_zh 第 7 章第 6 节'
  - type: 'mod'
    text: '有枪托、导轨、下挂三个槽位，可装《枪械目录》列出的 1 至 10、20 至 22、35、39 至 41、44 至 49、53、55、57 号配件。'
    source: '据 Fittings.cs:859-861 与 gse_catalog_zh 第 3 章'
  - type: 'repair'
    text: '带故障时用放大镜查表面、便携式 X 射线扫描仪查内部，再按故障拖工具或材料修；因为它能装配件，带优化要求的修枪顾客也会带它来。'
    source: '据 Repair.cs:209-331 与 RepairOrders.cs:275-286'
sources:
  - source: '来卖枪的帮派成员'
    detail: '“下层区帮派战争”期间，来卖枪的下层区公民有 19.4% 是帮派成员，只带二级的枪；二级 47 个型号各占 2.1%。'
    probability: '帮派成员来卖枪时每个二级型号 2.1%'
  - source: '林肯军火行'
    detail: '好感度 Lv.1 起出售二级枪，要 II 级武器许可证；每天每种 1 把。'
  - source: '退休枪匠的枪械箱'
    detail: '订枪械箱并选“冲锋枪”，枪的等级等于店里最高的武器许可证，没有故障；成色较差 10%、一般 50%、良好 35%、极佳 5%。'
    probability: '成色：较差 10%、一般 50%、良好 35%、极佳 5%'
related:
  - 'gse_w005'
  - 'gse_w027'
  - 'gse_w067'
  - 'gse_w055'
notes: '.45 口径，占 7×4 格；可修复度 45，没有枪口与弹匣槽。'
---
