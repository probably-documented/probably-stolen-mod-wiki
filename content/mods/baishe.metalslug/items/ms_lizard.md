---
item_id: 'ms_lizard'
mod: 'baishe.metalslug'
usage:
  - type: 'sell'
    text: '按活体动物卖: 雪人收 ANIMAL, 预算 1200; 也可以摆进展示柜钓上层区收藏家, 预算 260 + 0~40 + 天数×3'
    source: '据 MsTradePolicy.cs:68-78 与 MsVanillaBuyers.cs:9-75,126-154'
  - type: 'mod'
    text: 'merchant 类不进掉落表与小卖部; 相川姐妹商店动物池抽得到, 菲奥周五货单固定 1 只, 属于来路最稳的一档小动物'
    source: '据 MsSupply.cs:165-192; MsSistersShop.cs:52-64,98; MsFioWeekly.cs:14-25'
  - type: 'limit'
    text: '不吃鸟窝那一套: 源码没给蜥蜴单独的变色或养殖机制, 它只继承活体商品的分类; 3×1 的长条占格适合塞柜台边角'
    source: '据 MsCatalogAdditions.cs:63-68; MsChickenFarm.cs:12-20; MsNestUpgrades.cs:130-149'
sources:
  - source: '相川姐妹商店'
    detail: '动物池 13 种里抽 6 件, 蜥蜴在池内; 上架价随姐妹状态浮动 ±15% (据 MsSistersShop.cs:52-64,98,152-160)'
    probability: '池内等概率抽 6 件'
  - source: '菲奥周五货单'
    detail: '第 9 天起且已拿到相框, 周五固定货单里蜥蜴 1 只 (据 MsFioWeekly.cs:12,14-25,41-62)'
    probability: '每单 1 只'
related:
  - 'ms_longtail_rat'
  - 'ms_chameleon'
  - 'ms_toad'
  - 'ms_chicken'
notes: '3×1 格, 价格 35; ANIMAL|MS; 价格只比长尾鼠高 15, 却多占一格, 属于填充长条空位的便宜活物 (据 MsItemCatalog.cs:116,119)。'
---
