---
item_id: 'ms_monkey'
mod: 'baishe.metalslug'
usage:
  - type: 'sell'
    text: '当活体动物卖: 雪人收 ANIMAL, 预算 1200; 展示柜里摆猴子同样会引来上层区收藏家, 他一天只来一次, 预算随天数涨'
    source: '据 MsTradePolicy.cs:68-78 与 MsVanillaBuyers.cs:9-75,126-154'
  - type: 'mod'
    text: 'merchant 类既不进随机掉落也不进小卖部; 相川姐妹商店的动物池抽得到, 菲奥周五货单固定带 1 只'
    source: '据 MsSupply.cs:165-192 与 MsSistersShop.cs:52-64,98; MsFioWeekly.cs:14-25'
  - type: 'limit'
    text: '不是家禽: 不下蛋、不参与鸡的繁殖, 也不能像螃蟹或蛇那样给鸟窝扩容; 高 2 格只影响柜台摆放'
    source: '据 MsChickenFarm.cs:12-20 与 MsNestUpgrades.cs:130-149'
sources:
  - source: '相川姐妹商店'
    detail: '每次进店从 13 种动物里抽 6 件, 猴子在池内; 上架价按姐妹状态 -15% 或 +15% (据 MsSistersShop.cs:52-64,66-100,152-160)'
    probability: '池内等概率抽 6 件'
  - source: '菲奥周五货单'
    detail: '第 9 天起且已拿到相框, 周五固定货单里猴子 1 只 (据 MsFioWeekly.cs:12,14-25,41-62)'
    probability: '每单 1 只'
related:
  - 'ms_pig'
  - 'ms_langur'
  - 'ms_baboon'
  - 'ms_bird_nest'
notes: '2×2 格, 价格 80; ANIMAL|MS; 和长尾叶猴、狒狒同属灵长类活体, 只有价格与占格不同 (据 MsItemCatalog.cs:109,112,114)。'
---
