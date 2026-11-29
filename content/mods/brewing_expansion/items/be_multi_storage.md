---
item_id: 'be_multi_storage'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '当储物容器: 本体占 2×4 格, 内部 15×20 格; 物品与每页内格都带暗格标识, 治安部搜查时搜不出里面的东西'
    source: '据 RemainingItems.cs:56,200-204'
  - type: 'use'
    text: '按右键循环切换外观, 共 18 种(be_multi_storage 与 be_multi_storage_01 到 _17); 只换贴图, 不动格子和内容'
    source: '据 RemainingItems.cs:205-212,341-344,430-439'
  - type: 'use'
    text: '支持原版储藏区扩建套件: 每用 1 个加 1 个储物标签页, 最多 5 页; 每页仍是 15×20, 已有物品保留, 扩建出来的页面同样带暗格标识'
    source: '据 BrewingStorageKitSize.cs:8-14;StorageExpansion.cs:44-66;Localization/zh.csv:293'
  - type: 'limit'
    text: '同系列里小暗格 1200(内部 12×12)与迷你储存区 600(内部 12×20)都能扩页, 但只有暗格类的收纳仓和小暗格躲搜查, 迷你储存区只是普通储物区'
    source: '据 RemainingItems.cs:55-56,107,200-204'
sources:
  - source: '四十七的酿酒商店'
    detail: '货架坐标(10,3)上摆一件, 基础价 2500; 每次进店重新上货 (据 FormalShopLayout.cs:37;FormalShop.cs:170-173,266-320)'
  - source: '原版储藏区扩建套件'
    detail: '套件本身是原版物品, 本 mod 只把每个套件提供的页数定成 1 页, 上限沿用原版 (据 BrewingStorageKitSize.cs:8-14;Localization/zh.csv:293)'
related:
  - 'be_compact_smuggler_bay'
  - 'be_xuxu_mini_storage'
  - 'be_container_blindbox'
  - 'be_brewing_manual'
notes: '价格 2500, 占 2×4 格, 内部 15×20; 18 种外观; 同系列小暗格 1200、迷你储存区 600. (据 RemainingItems.cs:55-56,107,207-211)'
---
