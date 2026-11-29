---
item_id: 'ms_toad'
mod: 'baishe.metalslug'
usage:
  - type: 'sell'
    text: '活体动物: 雪人按 ANIMAL 收, 预算 1200; 摆进展示柜还会招来上层区动物收藏家, 他预算 260 + 0~40 + 天数×3'
    source: '据 MsTradePolicy.cs:68-77; MsVanillaBuyers.cs:108-153'
  - type: 'limit'
    text: '展示柜的 ANIMAL 导向池里也写着获救俘虏, 但他的收货单只有 FOOD 与 MEDICAL, 真上门也不会为蛤蟆开价'
    source: '据 MsVisits.cs:649-685; MsTradePolicy.cs:92-100,403-426'
  - type: 'limit'
    text: '不进鸟窝, 不参与鸡的繁殖与鸟窝养殖; 源码只给它 ANIMAL 类型和一句短描述, 没有成长、产蛋或加工'
    source: '据 MsCatalogAdditions.cs:118-121; MsChickenFarm.cs:12-20; MsChickenRules.cs:118-145'
  - type: 'mod'
    text: 'merchant 类既不进随机掉落表, 也不进小卖部货单, 只能等姐妹商店的动物池抽到它'
    source: '据 MsItemCatalog.cs:110; MsSupply.cs:31-45,165-183'
sources:
  - source: '相川姐妹商店'
    detail: '动物池 13 种(螃蟹、蛇加 11 种 ANIMAL 物品)每次抽 6 件, 蛤蟆在池内; 商店第 8 天起可发现 (据 MsSistersShop.cs:46,52-64,66-100; MsSistersShopLocation.cs:50-62)'
    probability: '13 种里抽 6 件'
related:
  - 'ms_tricolor_cat'
  - 'ms_snake'
  - 'ms_chicken'
  - 'ms_pig'
notes: '2×2 格, 价格 90; ANIMAL|MS; 同类里比猴子贵 10, 比金蝙蝠(320)便宜得多 (据 MsItemCatalog.cs:110; MsCatalogAdditions.cs:118-121)。'
---
