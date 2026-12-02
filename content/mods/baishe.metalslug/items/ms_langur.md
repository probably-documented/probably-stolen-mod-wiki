---
item_id: 'ms_langur'
mod: 'baishe.metalslug'
usage:
  - type: 'sell'
    text: '当活体动物上柜: 雪人的收购标签是 FOOD 与 ANIMAL, 预算 1200 上下浮动两成, 长尾叶猴按 85 的标价成交'
    source: '据 MsTradePolicy.cs:66-78, 269-278'
  - type: 'showcase'
    text: '摆进展示柜会引出上层区的动物收藏家, 预算 260 加随机与天数×3; 单只 85 不到 145 的类型线, 要两只以上才把 ANIMAL 压成主导类型'
    source: '据 MsVanillaBuyers.cs:30-64, 108-115, 126-154; MsVisits.cs:584-627'
  - type: 'limit'
    text: '不进鸡舍也不产蛋: 养殖判定只认小鸡与成鸡, 它拿不到健康、饱食、体重这些动物标签'
    source: '据 MsChickenFarm.cs:12-20; MsChicken.cs:244-271; MsCatalogAdditions.cs:44-49'
  - type: 'mod'
    text: 'merchant 类不进任何随机掉落表与小卖部货单; 出售货单里虽登记了它, 但周五的上货走固定篮子, 实际摆不出来'
    source: '据 MsSupply.cs:165-183; MsTradePolicy.cs:52-64; MsFioWeekly.cs:14-25, 41-62'
sources:
  - source: '相川姐妹商店'
    detail: '第 8 天起的夜间店铺, 每次上架 6 只随机活物, 池子是螃蟹、蛇再加全部 ANIMAL 物品共 13 种, 长尾叶猴在池内 (据 MsSistersShop.cs:52-64, 98; MsSistersShopLocation.cs:50-62)'
    probability: '13 种抽 6 只, 约 46%'
related:
  - 'ms_monkey'
  - 'ms_baboon'
  - 'ms_chicken'
  - 'ms_bird_nest'
notes: '价格 85, 占 2×2; 类型 ANIMAL|MS, 描述写的是可交易活体动物, 不参与鸡的繁殖与鸟窝养殖 (据 MsItemCatalog.cs:112; MsCatalogAdditions.cs:46-48)。'
---
