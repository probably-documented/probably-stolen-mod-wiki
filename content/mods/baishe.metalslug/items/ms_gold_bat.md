---
item_id: 'ms_gold_bat'
mod: 'baishe.metalslug'
usage:
  - type: 'sell'
    text: '活体动物, 可以卖给雪人(只收 ANIMAL, 预算 1200); 摆进展示柜会招来上层区动物收藏家, 他专收动物, 预算随天数涨: 260 + 0~40 + 天数×3'
    source: '据 MsTradePolicy.cs:68-77; MsVanillaBuyers.cs:9-75,108-153'
  - type: 'limit'
    text: '不参与养鸡和鸟窝养殖, 没有配方也没有加工用途, 描述里写明它只是可交易的活体动物; 掉落表里也没有它, merchant 类不注册掉落'
    source: '据 MsCatalogAdditions.cs:71-79; MsSupply.cs:165-183,185-192'
sources:
  - source: '相川姐妹商店'
    detail: '每次进店从 13 种动物里抽 6 件, 金蝙蝠在池内; 商店第 8 天起可发现（据 MsSistersShop.cs:46,52-64,66-100; MsSistersShopLocation.cs:50-62）'
related:
  - 'ms_crab'
  - 'ms_tricolor_cat'
  - 'ms_langur'
  - 'ms_chicken'
notes: '价格 320, 占 2×2 格; ANIMAL|MS; 没有掉落表, 也没有别的用途, 只能当活体商品买卖。(据 MsItemCatalog.cs:111; MsSupply.cs:174-182,185-192)'
---
