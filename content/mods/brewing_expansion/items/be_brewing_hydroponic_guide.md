---
item_id: 'be_brewing_hydroponic_guide'
mod: 'brewing_expansion'
usage:
  - type: 'learn'
    text: '双击开四页: 种植(四档作物的工时、单轮产量、矿物质比例)、收获(果实尺寸与巨大果)、品质(健康值换算品质分)、留种(四档证书与多年生)'
    source: '据 BrewingHydroponicGuide.cs:34-45,116-223'
  - type: 'learn'
    text: '种植页把四档排成表: 辣椒 16 工时／产量 4, 荔枝 24／3, 杨梅 40／3, 虚空李 56／2, 矿物质都在 0.75–2.25% 或 1–2% 之间'
    source: '据 BrewingHydroponicGuide.cs:125-141'
  - type: 'limit'
    text: '收获页按健康算迷你果占比: 健康 ≤15% 时全是迷你果, 16–30% 时 70%, 31–50% 时 30%, ≥51% 时不再出迷你果; 健康 96–99 时另有 20% 概率换 1 颗巨大果, 满 100 时 40%'
    source: '据 BrewingHydroponicGuide.cs:156-166;Localization/zh.csv:628-631'
  - type: 'limit'
    text: '品质页给出概率: 健康 ≤55% 时 70% 出 −1 分、30% 出 1 分, 56–85% 时 −1／1／2 分为 25/45/30, ≥86% 时 1 分 40%、2 分 60%; 指南不改变这些数值, 只是把它们写出来'
    source: '据 BrewingHydroponicGuide.cs:176-198'
sources:
  - source: '新人酿酒师开局'
    detail: '装备栏里和水培系统、酿酒手册一起发放, 不用另外购买（据 FormalTraits.cs:116-118;Localization/zh.csv:434）'
  - source: '丢失补发'
    detail: '起床或提前开店时若身上没有这本, 会补一本到柜台; 它和酿酒手册走同一套补发流程（据 BrewingManualDelivery.cs:9-60;ModEntry.cs:85-86）'
related:
  - 'be_brewing_manual'
  - 'be_incubator'
  - 'be_bayberry_seed'
  - 'be_bayberry_fruit'
  - 'be_liunian_ager'
notes: '价格 0, 占 2×3 格; 类型是 DOCUMENT, 载入时挂 IMPORTANT_TAG 与 GUIDE_PAPER_TAG。(据 RemainingItems.cs:68,279-282;BrewingHydroponicGuide.cs:21-32)'
---
