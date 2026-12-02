---
item_id: 'be_compact_smuggler_bay'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '当储物容器用, 内部分 12×12 格, 物品本身占 2×2; 容器会打上原版暗格标识, 内部储物格也换成暗格识别名, 治安部搜查时搜不出来'
    source: '据 RemainingItems.cs:55,198-204'
  - type: 'use'
    text: '支持原版储藏区扩建套件: 每用 1 个套件加 1 个储物标签页, 最多 5 页; 每页空间不变, 已有物品保留, 扩建出来的页面同样带暗格标识'
    source: '据 BrewingStorageKitSize.cs:8-14;StorageExpansion.cs:44-66;zh.csv:291'
  - type: 'sell'
    text: '基础价 1200, 摆在四十七的货架上, 每次进店补货'
    source: '据 RemainingItems.cs:55;FormalShopLayout.cs:38;FormalShop.cs:268-320'
sources:
  - source: '四十七的酿酒商店'
    detail: '货架坐标(12,3)上有一件, 基础价 1200; 每次进店重新上货（据 FormalShopLayout.cs:38;FormalShop.cs:268-320）'
related:
  - 'be_multi_storage'
  - 'be_xuxu_mini_storage'
  - 'be_container_blindbox'
  - 'be_brewing_manual'
notes: '价格 1200, 占 2×2 格, 内部 12×12; 同系列的多功能收纳仓是 2500／2×4、内部 15×20。(据 RemainingItems.cs:55-56)'
---
