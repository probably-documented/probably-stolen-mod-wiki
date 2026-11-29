---
item_id: 'ms_medal'
mod: 'baishe.metalslug'
usage:
  - type: 'sell'
    text: '当 LUXURY_ITEM 卖给收奢侈品的客人: 托勒密 (预算 6000) 与相川圆 (2500) 的收购标签里都有奢侈品; 火星人什么都收, 也能兜底接手'
    source: '据 MsTradePolicy.cs:134-144,160-170,210-220,403-426'
  - type: 'limit'
    text: '任何商人都不进货: 卖货白名单里点名把 ms_medal 拦掉, 所以货架上永远看不到它, 只能从玩家手里收; 也没有配方、加工或解序用途'
    source: '据 MsTradePolicy.cs:324-327; MsItemCatalog.cs:15'
  - type: 'mod'
    text: '来源固定在原版垃圾掉落表: 掉落类 junk 映射到 junkTable, 权重 0.8, 和破布骨头一个池子'
    source: '据 MsSupply.cs:49-73,165-192,194-211'
sources:
  - source: '原版垃圾掉落表'
    detail: '登记进 junkTable, 权重 0.8; 拾荒、容器与垃圾类结算都可能开出 (据 MsSupply.cs:49-73,165-192,194-211)'
    probability: '权重 0.8'
related:
  - 'ms_item_032'
  - 'ms_item_033'
  - 'ms_item_007'
  - 'ms_gold_coin'
notes: '2×2 格, 价格 10, 与大便（毕业论文）ms_item_007 同价, 描述就是拿战争调侃这一点; 与同名不同件的勋章（上级/下级）ms_item_032/033 无关, 那两件是解序器用的违禁品 (据 MsItemCatalog.cs:15,30-31; MsLocale.cs:170-173; MsCards.cs:23-56)。'
---
