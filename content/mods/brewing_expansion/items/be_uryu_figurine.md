---
item_id: 'be_uryu_figurine'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '拿到手就生效: 只要店里持有一件, 店铺吸引力直接 +100, 不用摆到展示柜上; 塞进背包或收纳容器里同样算'
    source: '据 Figurines.cs:32-52;FigurineAttractiveness.cs:11-25'
  - type: 'limit'
    text: '同款不叠加: 加成按手办款号去重, 石田雨龙摆两件也只加 100; 四款各计一份, 集齐共 +400'
    source: '据 Figurines.cs:34-52'
  - type: 'showcase'
    text: '它带 BE_DECORATION 标签, 摆出来只是好看, 不再额外计陈列加成; 嫌占地方收起来, 吸引力一点不少'
    source: '据 Figurines.cs:26,37;FigurineAttractiveness.cs:22'
sources:
  - source: '手办盲盒'
    detail: '夜晚去四十七的酿酒商店, 货架坐标(2,13)摆着手办盲盒, 基础价 800; 双击开盒在四款手办里等概率出一件, 每次进店补一件（据 FormalShopLayout.cs:68;RemainingItems.cs:91;RemainingConsumables.cs:174）'
    probability: '25%'
related:
  - 'be_ichigo_figurine'
  - 'be_rukia_figurine'
  - 'be_iridium_sea_cucumber_figurine'
  - 'be_figurine_blindbox'
  - 'be_wine_blindbox'
notes: '价格 0, 占 2×3 格; 只带 LUXURY_ITEM 类型, 标价 0, 卖不出价钱; 它按默认高度 3 建形, 同为四款里的标准尺寸。(据 Figurines.cs:13,22-24;FigurineDefinition.cs:17-25)'
---
