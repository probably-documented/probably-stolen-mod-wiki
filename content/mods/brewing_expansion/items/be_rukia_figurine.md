---
item_id: 'be_rukia_figurine'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '到手就生效: 只要店里拥有这件手办, 店铺吸引力直接 +100, 不必摆到展示柜上; 塞进背包或收进收纳容器里也照样算'
    source: '据 Figurines.cs:32-52;FigurineAttractiveness.cs:13-26'
  - type: 'limit'
    text: '同款不叠加: 加成按款号去重, 朽木露琪亚买两件也只加 100; 四款手办分别计, 集齐共 +400, 再买重复的款不再涨'
    source: '据 Figurines.cs:32-52'
  - type: 'showcase'
    text: '它带 BE_DECORATION 标签, 摆出来只是观赏, 不计陈列位加成; 嫌占地方收起来, 那 100 点吸引力一点不少'
    source: '据 Figurines.cs:26,32-52;FigurineAttractiveness.cs:22'
sources:
  - source: '手办盲盒'
    detail: '夜晚去四十七的酿酒商店, 货架坐标(2,13)摆着手办盲盒, 基础价 800; 双击开盒在四款手办里等概率出一件, 每次进店补一件（据 FormalShopLayout.cs:68;RemainingConsumables.cs:174;RemainingItems.cs:91）'
    probability: '25%'
related:
  - 'be_ichigo_figurine'
  - 'be_uryu_figurine'
  - 'be_iridium_sea_cucumber_figurine'
  - 'be_figurine_blindbox'
  - 'be_wine_blindbox'
notes: '价格 0, 占 2×3 格; 只带 LUXURY_ITEM 类型, 标价 0, 卖不出价钱; 摆出来是 2 格宽、3 格高。(据 Figurines.cs:11,22-24)'
---
