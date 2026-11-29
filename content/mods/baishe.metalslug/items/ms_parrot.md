---
item_id: 'ms_parrot'
mod: 'baishe.metalslug'
usage:
  - type: 'sell'
    text: '活鸟当 ANIMAL 卖: 雪人收, 预算 1200; 展示柜摆鹦鹉会招来上层区动物收藏家, 他只收标签为 ANIMAL 的东西, 鸟窝本身被拉黑'
    source: '据 MsTradePolicy.cs:68-78 与 MsVanillaBuyers.cs:108-154'
  - type: 'mod'
    text: 'merchant 类没有掉落表; 相川姐妹商店动物池能抽到, 菲奥周五固定货单里也带 1 只, 所以比同为鸟类的金蝙蝠多一个来路'
    source: '据 MsSupply.cs:165-192; MsSistersShop.cs:52-64,98; MsFioWeekly.cs:14-25'
  - type: 'limit'
    text: '是鸟但不是家禽: 不会被 ms_chicken/ms_chick 的繁殖与产蛋逻辑接管, 也不下蛋; 2×3 的竖长外形只考验柜台纵向空间'
    source: '据 MsChickenFarm.cs:12-20; MsItemCatalog.cs:117'
sources:
  - source: '相川姐妹商店'
    detail: '动物池 13 种里抽 6 件, 鹦鹉在池内; 留美失踪时上架价 +15%, 姐妹团聚时 -15% (据 MsSistersShop.cs:52-64,98,152-160)'
    probability: '池内等概率抽 6 件'
  - source: '菲奥周五货单'
    detail: '第 9 天起且已拿到相框, 周五固定货单里鹦鹉 1 只 (据 MsFioWeekly.cs:12,14-25,41-62)'
    probability: '每单 1 只'
related:
  - 'ms_pig'
  - 'ms_lizard'
  - 'ms_gold_bat'
  - 'ms_bird_nest'
notes: '2×3 格, 价格 180; ANIMAL|MS; 图标缩放单独设成 1.3879, 和臭鞋、香蕉同一档 (据 MsItemCatalog.cs:117; MsIconSizing.cs:13-15)。'
---
