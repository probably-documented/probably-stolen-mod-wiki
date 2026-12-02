---
item_id: 'be_midautumn_jade_rabbit'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '绒毛兔子抱着玉杵, 持有即 +100 店铺吸引力; 放在收纳容器里也算, 和宫灯、云月灯同为 2×2'
    source: '据 FormalDecorationAttraction.cs:10-18;RemainingItems.cs:71'
  - type: 'limit'
    text: '同名只算一次: 第二只玉兔不再加; 想凑满 +400 得把另外三款装饰也各来一件'
    source: '据 FormalDecorationAttraction.cs:14-17'
  - type: 'sell'
    text: '标价 0, 卖不出价; 吸引力按持有算, 卖掉它就少 100'
    source: '据 RemainingItems.cs:71,152,269-271'
sources:
  - source: '中秋盲盒「限定」'
    detail: '中秋盲盒七件里占 10%, 与折扇、宫灯、云月灯同档; 四件装饰合计 40%, 玉兔是其中唯一的人偶造型（据 RemainingConsumables.cs:176）'
    probability: '10%'
related:
  - 'be_midautumn_blindbox'
  - 'be_midautumn_lantern'
  - 'be_midautumn_moon_fan'
  - 'be_midautumn_moon_lamp'
  - 'be_ichigo_figurine'
notes: '价格 0, 占 2×2 格; 中秋装饰的加成按物品种类去重, 重复持有不加。(据 RemainingItems.cs:71;FormalDecorationAttraction.cs:14-17)'
---
