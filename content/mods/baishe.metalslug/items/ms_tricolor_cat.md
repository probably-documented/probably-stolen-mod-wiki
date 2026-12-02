---
item_id: 'ms_tricolor_cat'
mod: 'baishe.metalslug'
usage:
  - type: 'sell'
    text: '活体动物: 雪人按 ANIMAL 收, 预算 1200; 330 的单价是全动物池里最贵的一只'
    source: '据 MsTradePolicy.cs:68-77; MsItemCatalog.cs:107-116'
  - type: 'showcase'
    text: '单价 330, 一件就过展示柜 145 的货值线; 摆柜会招来上层区动物收藏家(预算 260 + 0~40 + 天数×3, 只收动物), ANIMAL 导向池里另有获救俘虏, 但他只收 FOOD 与 MEDICAL'
    source: '据 MsVanillaBuyers.cs:25-74,108-153; MsVisits.cs:584-628,649-685'
  - type: 'limit'
    text: '不进鸟窝, 不参与鸡的繁殖与鸟窝养殖; 描述本身就写明它只是可交易的活物'
    source: '据 MsCatalogAdditions.cs:23-26; MsChickenFarm.cs:12-20'
  - type: 'mod'
    text: 'merchant 类不进随机掉落表, 补给站也不要它, 只能从姐妹商店的动物池里抽'
    source: '据 MsItemCatalog.cs:107; MsSupply.cs:31-45,165-183'
sources:
  - source: '相川姐妹商店'
    detail: '动物池 13 种每次抽 6 件, 三花猫在池内; 商店第 8 天起可发现, 当日状态会让价格整体 ±15% (据 MsSistersShop.cs:46,52-64,66-100,152-160,182-201; MsSistersShopLocation.cs:50-62)'
    probability: '13 种里抽 6 件'
related:
  - 'ms_toad'
  - 'ms_pig'
  - 'ms_monkey'
  - 'ms_longtail_rat'
notes: '3×2 格, 价格 330, 比金蝙蝠(320)还贵, 是动物池里的头一份; ANIMAL|MS (据 MsItemCatalog.cs:107; MsCatalogAdditions.cs:23-26)。'
---
