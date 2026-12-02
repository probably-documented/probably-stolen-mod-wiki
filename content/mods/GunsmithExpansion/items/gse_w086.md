---
item_id: 'gse_w086'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'order'
    text: '革命军联络人的高危级长期合同收反器材步枪、榴弹发射器或重机枪，火力至少 95；这把火力正好 95，达标。要接这份合同，店里得有 III 级武器许可证、革命军声望至少 30。'
    source: '据 Contracts.cs:122-130、273-287 与 gse_manual_zh 第 7 章第 3 节'
  - type: 'repair'
    text: '带故障时用放大镜查表面、便携式 X 射线扫描仪查内部，再按故障拖工具或材料修；它不是老式与古董，6 种故障都可能出。'
    source: '据 Faults.cs:19-27、120-128 与 Repair.cs:209-331'
  - type: 'limit'
    text: '高危级违禁，没有第 4 级许可证；没有配件窗口，不能测绘也没有 3D 打印机芯片；放进展示柜后，治安部会按违禁枪来盘查。'
    source: '据 Items.cs:64-176 与 gse_manual_zh 第 1、5、10 章'
sources:
  - source: '林肯军火行'
    detail: '高危级违禁只在到店时额外抽；好感度 Lv.3、Lv.4 的概率为 5%、8%，要 III 级武器许可证，电话不卖。'
    probability: '每次到店 5%（Lv.3）或 8%（Lv.4）'
  - source: '修枪顾客'
    detail: '4 级维修证书时，带来的枪有 20% 是高危级违禁，具体型号在 5 把高危枪中随机；1 至 3 级证书不会出高危。'
    probability: '4 级证书时 20%'
  - source: '小偷带来的带故障枪'
    detail: '小偷、扒手有 25% 带一把带故障的枪，其中 10% 是高危级违禁。'
    probability: '25% × 10%'
related:
  - 'gse_w069'
  - 'gse_w097'
  - 'gse_w124'
  - 'gse_w052'
notes: '40 毫米榴弹，占 8×3 格；可修复度 40；无配件槽；不能测绘、打印；卖给革命军合同是它最稳的出手方式。'
---
