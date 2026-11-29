---
item_id: 'ms_snake'
mod: 'baishe.metalslug'
usage:
  - type: 'drag-target'
    text: '把蛇拖到鸟窝上, 每次消耗 1 条, 鸟窝纵向加高 2 格; 内部从 6×6 起, 同一方向最多叠 5 层, 叠满就拖不上去了'
    source: '据 MsNestUpgrades.cs:130-212; MsChickenRules.cs:82-94'
  - type: 'sell'
    text: '活体动物: 雪人按 ANIMAL 收, 预算 1200; 摆进展示柜会引来上层区动物收藏家, 他预算 260 + 0~40 + 天数×3, 只收动物'
    source: '据 MsTradePolicy.cs:68-77; MsVanillaBuyers.cs:108-153; MsVisits.cs:631-647'
  - type: 'limit'
    text: '不是家禽: 放进鸟窝不会被养起来, 不下蛋也不长大, 只是当纵向扩容的材料被吃掉'
    source: '据 MsNestUpgrades.cs:130-212,214-221; MsChickenRules.cs:11,82-94'
  - type: 'mod'
    text: '只有 ANIMAL 类型, 不在 MsItemCatalog.All 里, 所以没有掉落表与货架规格; 姐妹商店的动物池单独把螃蟹和蛇列进去'
    source: '据 MsNestUpgrades.cs:19-22,223-237; MsSistersShop.cs:46,52-64'
sources:
  - source: '相川姐妹商店'
    detail: '动物池 13 种(螃蟹、蛇加 11 种 ANIMAL 物品)每次抽 6 件, 蛇固定占一席; 商店第 8 天起可发现 (据 MsSistersShop.cs:46,52-64,66-100; MsSistersShopLocation.cs:50-62)'
    probability: '13 种里抽 6 件'
related:
  - 'ms_crab'
  - 'ms_bird_nest'
  - 'ms_toad'
  - 'ms_tricolor_cat'
notes: '2×2 格, 价格 60; 只有 ANIMAL 类型, 没有 MS 标签; 与螃蟹一纵一横, 两轴各叠满 5 次后鸟窝内部到 16×16 (据 MsNestUpgrades.cs:19-22,223-237; MsChickenRules.cs:91-94)。'
---
