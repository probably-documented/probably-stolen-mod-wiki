---
item_id: 'be_midautumn_lantern'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '六角宫灯, 持有即 +100 店铺吸引力, 收在容器里同样有效; 四件装饰各一份, 与四款手办的加成同时生效'
    source: '据 FormalDecorationAttraction.cs:10-18;FigurineAttractiveness.cs:9-30;RemainingItems.cs:72'
  - type: 'limit'
    text: '同款堆多少盏都只算一件: 计数按物品 id 去重, 第二盏不会把 +100 变成 +200'
    source: '据 FormalDecorationAttraction.cs:14-17;RemainingItems.cs:72'
  - type: 'sell'
    text: '标价 0, 卖不出价; 它不是酿酒灯牌, 不参与把四十七排进队伍'
    source: '据 RemainingItems.cs:72,152;FormalVisitors.cs:608-620'
sources:
  - source: '中秋盲盒「限定」'
    detail: '中秋盲盒七件里占 10%, 与折扇、玉兔、云月灯同档; 抽出后是一件 2×2 的装饰, 不进展示柜也能加吸引力（据 RemainingConsumables.cs:176;FormalDecorationAttraction.cs:14-17）'
    probability: '10%'
related:
  - 'be_midautumn_blindbox'
  - 'be_midautumn_moon_fan'
  - 'be_midautumn_jade_rabbit'
  - 'be_midautumn_moon_lamp'
  - 'be_brewery_sign'
notes: '价格 0, 占 2×2 格; 四件中秋装饰集齐共 +400 吸引力, 同款不重复计。(据 RemainingItems.cs:72;FormalDecorationAttraction.cs:14-17)'
---
