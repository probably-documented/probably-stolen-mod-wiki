---
item_id: 'ms_baboon'
mod: 'baishe.metalslug'
usage:
  - type: 'sell'
    text: '当活体动物上柜: 基础价 180, 占 2×2; 带 ANIMAL 收购标签的客人会接, 雪人就只收 FOOD 与 ANIMAL'
    source: '据 MsItemCatalog.cs:114 与 MsTradePolicy.cs:70-75'
  - type: 'limit'
    text: '不进鸟窝, 不参与鸡的繁殖与产蛋, 也没有自己的成长或产蛋周期; 源码只把它算作可交易活物'
    source: '据 MsCatalogAdditions.cs:51-55 与 MsChickenFarm.cs:12-20'
  - type: 'mod'
    text: 'merchant 类不进随机掉落表, 也不进小卖部货单; 货架上只能从相川姐妹商店的动物池里抽到'
    source: '据 MsItemCatalog.cs:114 与 MsSupply.cs:165-183'
sources:
  - source: '相川姐妹商店'
    detail: '第 8 天起的夜间外出地点, 每次进店上架 6 只随机活体动物, 池子是螃蟹, 蛇与全部 ANIMAL 类物品, 本件在池内 (据 MsSistersShop.cs:52-64, 98; MsSistersShopLocation.cs:50-62)'
    probability: '池内等概率抽 6 件'
related:
  - 'ms_chameleon'
  - 'ms_monkey'
  - 'ms_langur'
  - 'ms_chicken'
notes: '2×2 格, 价格 180; 姐妹商店的团聚与失踪状态会让上架价 -15% 或 +15% (据 MsItemCatalog.cs:114; MsSistersShop.cs:152-160)。'
---
