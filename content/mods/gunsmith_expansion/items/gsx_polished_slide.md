---
item_id: 'gsx_polished_slide'
mod: 'gunsmith_expansion'
usage:
  - type: 'drag-target'
    text: '装进手枪的特殊槽：风格 +35，其余五项不变；只认 10 把枪——打印枪、手工手枪、重型手工手枪、格洛克机匣、哨兵10、Malorian、守卫10、炸鸡、大黄蜂、五七。蝰蛇也是手枪却不在名单里，描述里的「仅限手枪」比源码宽，实际以名单为准。'
    source: '据 GunMods.cs:56、GunMods.cs:65-104、Guns.cs:49、Guns.cs:101'
  - type: 'limit'
    text: '与金色镶嵌互斥：两件同属 gsx_finish 独占组，装上一件另一件就装不上，只能拆下来换。'
    source: '据 GunMods.cs:62'
  - type: 'sell'
    text: '螺丝刀拆解回收：按价值 80 的 40% 结算，返 1 个枪械零件。'
    source: '据 Salvage.cs:31-65'
sources:
  - source: '维克丝军械库'
    detail: '库存等级 0 的货，标价 110；折后价 82.5 低于「价值 1.2 倍」的 96，订单簿与黑市人脉都压不动，按原价卖。（据 NightShop.cs:68、NightShop.cs:303-330、NightShop.cs:550-609）'
  - source: '零件箱'
    detail: '常见表权重 8/117，稀有表里没有它；开箱必出 2 件常见，15% 再出 1 件稀有。（据 Crates.cs:30-66、Crates.cs:318-330）'
    probability: '常见 8/117'
  - source: '地下枪匠开局'
    detail: '选这个开局时后柜台直接放一件，连同全息瞄具、枪口制退器、斜角握把各一件。（据 Perks.cs:70-73）'
related:
  - 'gsx_gold_inlay'
  - 'gsx_match_trigger'
  - 'gsx_compact_smg'
  - 'gsx_crate_parts'
notes: '价格 80、占 2×1；GUN_MOD 特殊槽件，纯装饰只加风格。枪械调校师的溢价表里没有它，卖给他不会变成溢价货（据 GunMods.cs:56、Workshop.cs:136-146）。'
---
