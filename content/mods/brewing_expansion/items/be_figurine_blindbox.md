---
item_id: 'be_figurine_blindbox'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '双击开盒, 在 4 款手办里等概率抽一件: 黑崎一护、朽木露琪亚、石田雨龙、噢我的天啊是铱星大海参'
    source: '据 RemainingConsumables.cs:174;Figurines.cs:10-13'
  - type: 'limit'
    text: '抽到的手办摆出来按款计吸引力: 每集齐一种 +100 点店铺吸引力, 同款重复拿只算一份; 手办自身的标价是 0'
    source: '据 Figurines.cs:47-70;Figurines.cs:29-36'
  - type: 'limit'
    text: '盒子得放在自己的容器里才开得动; 开出时没有能放下的空位, 这次不生效, 盒子也不会被消耗'
    source: '据 RemainingConsumables.cs:202-207,226-285'
  - type: 'sell'
    text: '不开盒也能按基础价 800 当奢侈品卖掉'
    source: '据 RemainingItems.cs:91,152,261-264'
sources:
  - source: '四十七的酿酒商店'
    detail: '夜晚去酿酒商店, 货架上摆着一件(坐标 2,13), 基础价 800; 每次进店补一次货, 买走后要等下一趟（据 FormalShopLayout.cs:68;FormalShop.cs:170-189;RemainingItems.cs:91）'
related:
  - 'be_ichigo_figurine'
  - 'be_rukia_figurine'
  - 'be_uryu_figurine'
  - 'be_iridium_sea_cucumber_figurine'
  - 'be_wine_blindbox'
  - 'be_container_blindbox'
notes: '价格 800, 占 2×2 格; 四款等概率, 集齐四款共 +400 吸引力, 第 5 件起不再加成。(据 RemainingItems.cs:91;Figurines.cs:9-13,47-70)'
---
