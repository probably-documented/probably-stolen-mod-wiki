---
item_id: 'gse_w084'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'collect'
    text: '收藏家“老式与古董”主题要成色极佳或全新、合法、风格至少 99 的老枪；这把风格 100，收藏估价 710，成交时先把市场价按 710 对 310 的比例放大，再多付 50%。'
    source: '据 Collection.cs:33-53、85-94 与 Catalog.cs:242-248'
  - type: 'repair'
    text: '带故障时用放大镜查表面、便携式 X 射线扫描仪查内部，再按故障拖工具或材料修；老式与古董没有线路故障，只有 5 种故障可出。'
    source: '据 Faults.cs:19-27、120-128 与 Repair.cs:209-331'
  - type: 'limit'
    text: '没有配件窗口，一件配件都装不上；带优化要求的修枪顾客不会带它。它也没有 3D 打印机芯片，不能测绘、不能打印。'
    source: '据 Items.cs:64-176、RepairOrders.cs:275-286 与 gse_manual_zh 第 5 章'
sources:
  - source: '林肯军火行'
    detail: '老式与古董不进常规货架，只在到店时额外抽一把；好感度 Lv.0 至 Lv.4 的概率依次为 5%、8%、10%、12%、15%，要 I 级武器许可证，电话不卖。'
    probability: '每次到店 5% 至 15%，随好感度提高'
  - source: '修枪顾客'
    detail: '1 级证书时带来的枪 100% 是一级管制，具体型号在一级管制的 37 个型号中随机；2 至 4 级证书时是一级管制的概率依次为 40%、20%、16%。'
    probability: '1 级证书时 100% 抽一级管制'
  - source: '带故障的枪'
    detail: '小偷 25%、来卖货的拾荒客 20% 带一把带故障的枪；垃圾倾倒场另有 0.75% 捡到一级管制的枪。'
    probability: '小偷 25%、拾荒客 20%、垃圾场 0.75%'
related:
  - 'gse_w032'
  - 'gse_w092'
  - 'gse_w096'
notes: '老式与古董没有线路故障，只有 5 种故障；无配件槽；不能测绘、打印；收藏家估价 710（据 Catalog.cs:242-248 与 gse_manual_zh 第 7 章）。'
---
