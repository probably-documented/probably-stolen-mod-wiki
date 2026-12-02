---
item_id: 'be_midautumn_moon_fan'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '持有即给店铺吸引力 +100, 收在柜台或背包里也算, 不用摆出来; 四件中秋装饰各算一份, 折扇、宫灯、玉兔、云月灯集齐共 +400'
    source: '据 FormalDecorationAttraction.cs:10-18;RemainingItems.cs:69-72'
  - type: 'limit'
    text: '同一款多拿只按一份算, 两把折扇仍是 +100; 它是四件里唯一占 2×3 的, 其余三件都是 2×2'
    source: '据 FormalDecorationAttraction.cs:14-17;RemainingItems.cs:69-72'
  - type: 'sell'
    text: '标价 0, 卖不出价; 加成不需要卖出也不需要展示, 拿到手就生效'
    source: '据 RemainingItems.cs:69,152,269-271'
sources:
  - source: '中秋盲盒「限定」'
    detail: '中秋盲盒七件奖品里, 蟾宫折桂扇占 10%; 同档还有花好月圆灯、蟾宫玉兔与云开月明灯, 四件装饰合计 40%(据 RemainingConsumables.cs:176)'
    probability: '10%'
related:
  - 'be_midautumn_blindbox'
  - 'be_midautumn_lantern'
  - 'be_midautumn_jade_rabbit'
  - 'be_midautumn_moon_lamp'
  - 'be_midautumn_moon_osmanthus'
notes: '价格 0, 占 2×3 格; 四件装饰集齐共 +400 吸引力, 重复款不再加。(据 RemainingItems.cs:69;FormalDecorationAttraction.cs:14-17)'
---
