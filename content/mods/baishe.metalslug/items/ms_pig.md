---
item_id: 'ms_pig'
mod: 'baishe.metalslug'
usage:
  - type: 'sell'
    text: '活体猪上柜按 ANIMAL 卖: 雪人只收 FOOD 与 ANIMAL, 预算 1200; 摆进展示柜会招来上层区动物收藏家, 预算 260 + 0~40 + 天数×3, 够买下两三头'
    source: '据 MsTradePolicy.cs:68-78 与 MsVanillaBuyers.cs:9-75,126-154'
  - type: 'mod'
    text: 'merchant 类不注册掉落表, 小卖部也不进货; 两个来路是相川姐妹商店的动物池, 以及菲奥周五固定货单里的 1 头猪'
    source: '据 MsSupply.cs:165-192 与 MsSistersShop.cs:52-64,98; MsFioWeekly.cs:14-25'
  - type: 'limit'
    text: '不进养鸡流程: 源码判定家禽只看 ms_chick 与 ms_chicken, 鸟窝扩容材料只认螃蟹和蛇, 猪只能当活体商品摆放或卖出'
    source: '据 MsChickenFarm.cs:12-20 与 MsNestUpgrades.cs:130-149,214-221'
sources:
  - source: '相川姐妹商店'
    detail: '第 8 天起的夜间地点, 动物池 13 种里抽 6 件, 猪在池内; 姐妹团聚时全场 -15%, 留美失踪时 +15% (据 MsSistersShop.cs:52-64,66-100,152-160; MsSistersShopLocation.cs:50-62)'
    probability: '池内等概率抽 6 件'
  - source: '菲奥周五货单'
    detail: '第 9 天起且拿到相框后, 周五上门的固定货单里猪 1 头, 柜台放不下时下次只补差额 (据 MsFioWeekly.cs:12,14-25,41-62,105-199)'
    probability: '每单 1 头'
related:
  - 'ms_monkey'
  - 'ms_parrot'
  - 'ms_lizard'
  - 'ms_chicken'
notes: '3×2 格, 价格 230, 是这批里最贵的活体动物; ANIMAL|MS; 描述由 MsCatalogAdditions 补写, 只说明可交易 (据 MsItemCatalog.cs:108; MsCatalogAdditions.cs:111-116)。'
---
