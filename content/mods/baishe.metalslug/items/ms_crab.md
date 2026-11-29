---
item_id: 'ms_crab'
mod: 'baishe.metalslug'
usage:
  - type: 'drag-target'
    text: '把螃蟹拖到鸟窝上, 每次消耗 1 只, 鸟窝横向加宽 2 格; 鸟窝从 6×6 起, 同一方向最多叠 5 层, 叠满就拖不上去了; 自己与鸟窝都得是已拥有的物品, 鸟窝还得有可用的笼内空间'
    source: '据 MsNestUpgrades.cs:130-149,151-212; MsChickenRules.cs:82-94'
  - type: 'sell'
    text: '活体动物商品: 雪人收 ANIMAL, 收购预算 1200; 摆进展示柜会引来上层区动物收藏家, 他只收动物, 预算 260 + 0~40 + 天数×3'
    source: '据 MsTradePolicy.cs:68-77; MsVanillaBuyers.cs:9-75,108-153'
  - type: 'limit'
    text: '不算家禽: 放进鸟窝不会被养起来, 也不下蛋, 只作为横向扩容材料被吃掉; 没有配方, 也不能加工'
    source: '据 MsNestUpgrades.cs:151-212,214-221'
sources:
  - source: '相川姐妹商店'
    detail: '每次进店重新铺货, 动物池 13 种里抽 6 件, 螃蟹在池内; 商店第 8 天起可发现（据 MsSistersShop.cs:46,52-64,66-100; MsSistersShopLocation.cs:50-62）'
related:
  - 'ms_snake'
  - 'ms_bird_nest'
  - 'ms_chicken'
  - 'ms_gold_bat'
notes: '价格 88, 占 3×2 格; 只有 ANIMAL 类型, 没有 MS 标签; 不在 MsItemCatalog.All 里, 因此没有掉落表, 只能在商店买到。(据 MsNestUpgrades.cs:15-18,223-237; MsSupply.cs:185-192)'
---
