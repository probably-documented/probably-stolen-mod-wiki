---
item_id: 'be_iridium_sea_cucumber_figurine'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '四款手办里最矮的一件, 只占 2×2 格, 窄柜、抽屉和墙角都塞得下; 加成不看尺寸, 持有就 +100 店铺吸引力'
    source: '据 Figurines.cs:13,22-24;FigurineAttractiveness.cs:22'
  - type: 'limit'
    text: '标价 0, 当奢侈品卖掉也换不回钱; 它的作用只有占位的吸引力加成, 值不值取决于你还缺不缺另外三款'
    source: '据 Figurines.cs:23-24'
  - type: 'limit'
    text: '同款重复拿没有任何额外收益: 吸引力按款号去重, 这一款最多 100; 想凑满 400 得把黑崎一护、朽木露琪亚、石田雨龙也收齐'
    source: '据 Figurines.cs:32-52'
sources:
  - source: '手办盲盒'
    detail: '盒子里四款等概率, 开盒时没有能放下 2×2 的空位这次就不生效, 盒子也不会被消耗; 盲盒本身在货架坐标(2,13), 基础价 800（据 RemainingConsumables.cs:174,202-207;FormalShopLayout.cs:68;RemainingItems.cs:91）'
    probability: '25%'
related:
  - 'be_ichigo_figurine'
  - 'be_rukia_figurine'
  - 'be_uryu_figurine'
  - 'be_figurine_blindbox'
  - 'be_container_blindbox'
notes: '价格 0, 占 2×2 格; 四款里其余三款都是 2×3, 只有它按 2 格高度造。(据 Figurines.cs:13,22)'
---
