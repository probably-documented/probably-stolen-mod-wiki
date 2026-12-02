---
item_id: 'ms_longtail_rat'
mod: 'baishe.metalslug'
usage:
  - type: 'sell'
    text: '活体鼠按 ANIMAL 上柜: 雪人收, 预算 1200; 展示柜里摆出来同样会招上层区动物收藏家, 是触发这条支线最便宜的道具之一'
    source: '据 MsTradePolicy.cs:68-78 与 MsVanillaBuyers.cs:9-75,126-154'
  - type: 'mod'
    text: 'merchant 类没有掉落表; 相川姐妹商店动物池能抽到, 菲奥周五固定货单也带 1 只, 20 元的价格基本是走量'
    source: '据 MsSupply.cs:165-192; MsSistersShop.cs:52-64,98; MsFioWeekly.cs:14-25'
  - type: 'limit'
    text: '只是商品: 不会被鸡的繁殖逻辑接收, 也不是鸟窝扩容材料; 2×1 格, 卖一只的利润还不如占用的半行柜台'
    source: '据 MsChickenFarm.cs:12-20; MsNestUpgrades.cs:130-149; MsItemCatalog.cs:116'
sources:
  - source: '相川姐妹商店'
    detail: '动物池 13 种里抽 6 件, 长尾鼠在池内; 姐妹商店状态会把上架价压 -15% 或抬 +15% (据 MsSistersShop.cs:52-64,98,152-160)'
    probability: '池内等概率抽 6 件'
  - source: '菲奥周五货单'
    detail: '第 9 天起且已拿到相框, 周五固定货单里长尾鼠 1 只 (据 MsFioWeekly.cs:12,14-25,41-62)'
    probability: '每单 1 只'
related:
  - 'ms_lizard'
  - 'ms_toad'
  - 'ms_gold_bat'
  - 'ms_chicken'
notes: '2×1 格, 价格 20, 是全部活体动物里最便宜的; ANIMAL|MS (据 MsItemCatalog.cs:116)。'
---
