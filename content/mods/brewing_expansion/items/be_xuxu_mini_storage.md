---
item_id: 'be_xuxu_mini_storage'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '当储物容器: 本体占 2×2 格, 内部 12×20 格; 它是普通储物区, 不躲治安部搜查'
    source: '据 RemainingItems.cs:107,198-204'
  - type: 'use'
    text: '右键循环切换四种外观 be_mini_storage_1 到 _4, 只换贴图, 格子数和里面的东西都不动'
    source: '据 RemainingItems.cs:205-212,341-344,430-439'
  - type: 'use'
    text: '支持原版储藏区扩建套件: 每用 1 个加 1 个储物标签页, 最多 5 页; 每页仍是 12×20, 已有物品保留'
    source: '据 BrewingStorageKitSize.cs:8-14;StorageExpansion.cs:7-11;Localization/zh.csv:387'
  - type: 'limit'
    text: '比 2500 的多功能收纳仓便宜, 但外框只有它一半(2×4), 内部 12×20 也小, 外观只有 4 种, 且没有暗格'
    source: '据 RemainingItems.cs:56,107;Localization/zh.csv:292,387'
sources:
  - source: '四十七的酿酒商店'
    detail: '货架坐标(12,5)摆一件, 基础价 600; 每次进店重新上货（据 FormalShopLayout.cs:39;FormalShop.cs:266-320）'
related:
  - 'be_multi_storage'
  - 'be_compact_smuggler_bay'
  - 'be_container_blindbox'
  - 'be_brewing_manual'
notes: '价格 600, 占 2×2 格, 内部 12×20; 模板是原版 storage_bay, 初始外观为 be_mini_storage_1。(据 RemainingItems.cs:107,342-344)'
---
