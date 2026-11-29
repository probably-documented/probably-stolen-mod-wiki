---
item_id: 'ms_chameleon'
mod: 'baishe.metalslug'
usage:
  - type: 'sell'
    text: '当活体动物上柜: 占 3×1, 基础价 60; 带 ANIMAL 收购标签的客人会接, 比狒狒便宜但更占柜台长边'
    source: '据 MsItemCatalog.cs:113 与 MsTradePolicy.cs:70-75'
  - type: 'limit'
    text: '不进鸟窝, 不参与鸡的繁殖与产蛋; 源码没有给它单独的变色或隐身机制, 只按可交易活物处理'
    source: '据 MsCatalogAdditions.cs:88-95 与 MsChickenFarm.cs:12-20'
  - type: 'mod'
    text: 'merchant 类不进随机掉落表与小卖部货单; 只在相川姐妹商店的动物池里出现'
    source: '据 MsSupply.cs:165-183 与 MsSistersShop.cs:52-64'
sources:
  - source: '相川姐妹商店'
    detail: '第 8 天起的夜间外出地点, 每次进店上架 6 只随机活体动物, 池子是螃蟹, 蛇与全部 ANIMAL 类物品, 本件在池内 (据 MsSistersShop.cs:52-64, 98; MsSistersShopLocation.cs:50-62)'
    probability: '池内等概率抽 6 件'
related:
  - 'ms_baboon'
  - 'ms_lizard'
  - 'ms_longtail_rat'
  - 'ms_chicken'
notes: '3×1 格, 价格 60; 与狒狒同属 merchant 活体, 只在姐妹商店上架 (据 MsItemCatalog.cs:113)。'
---
