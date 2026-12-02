---
item_id: 'be_midautumn_moon_lamp'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '持有即 +100 店铺吸引力, 和折扇、宫灯、玉兔分别计, 四款各一件共 +400; 它自身占 2×2, 塞在收纳容器里也照样算'
    source: '据 FormalDecorationAttraction.cs:10-18;RemainingItems.cs:70'
  - type: 'limit'
    text: '同款不叠加, 两盏云开月明灯只加一次; 与手办的吸引力加成互不冲突, 两边同时计入'
    source: '据 FormalDecorationAttraction.cs:14-17;FigurineAttractiveness.cs:9-30'
  - type: 'sell'
    text: '标价 0, 卖不出价; 它只是摆件, 双击不会开出东西'
    source: '据 RemainingItems.cs:70,152,269-271'
sources:
  - source: '中秋盲盒「限定」'
    detail: '中秋盲盒七件里占 10%, 与折扇、玉兔、宫灯同档; 开出后是一件 2×2 的装饰, 不进展示柜也能加吸引力（据 RemainingConsumables.cs:176;FormalDecorationAttraction.cs:14-17）'
    probability: '10%'
related:
  - 'be_midautumn_blindbox'
  - 'be_midautumn_moon_fan'
  - 'be_midautumn_lantern'
  - 'be_midautumn_jade_rabbit'
  - 'be_iridium_sea_cucumber_figurine'
notes: '价格 0, 占 2×2 格; 同款重复不再加, 与另外三件装饰、四款手办分别累计。(据 RemainingItems.cs:70;FormalDecorationAttraction.cs:14-17)'
---
