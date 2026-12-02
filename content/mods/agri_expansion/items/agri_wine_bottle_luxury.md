---
item_id: 'agri_wine_bottle_luxury'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'seal'
    text: '空瓶容量 750 mL：放进酿酒终端的输出格按「封装酒瓶」，或放进酒桶的酒瓶格按「批量封装」，每瓶消耗 750 mL 同种酒液'
    source: '据 AgriWineItems.cs:172-181;AgriWineTerminal.cs:1021-1026;AgriWineItems.cs:289-322'
  - type: 'premium'
    text: '奢华瓶让这瓶酒售价 +50%，而且不管酒质几分都直接归为奢侈品；瓶身与酒名按酒的配方和品质重设'
    source: '据 AgriWineItems.cs:177-181,416-421'
  - type: 'empty'
    text: '空瓶只装一种酒，封好后不能再用；它比高级瓶贵，但只多卖三成，值不值看这批酒的品质'
    source: '据 AgriWineItems.cs:177-181,384-400'
sources:
  - source: '3D 打印'
    detail: '用奢华酒瓶打印芯片在 3D 打印机里制作，另需 3D 打印塑料×2、金属锭×2、玻璃碎片×2；芯片在解锁批量酿酒后向酿酒师购买（据 AgriWineItems.cs:31-51,140-155;AgriWineAccess.cs:43,97-104）'
  - source: '售价与占格'
    detail: '价格 65、占 1×4 格，空瓶本身不带品类（据 AgriWineItems.cs:177,196）'
related:
  - 'agri_wine_bottle_fine'
  - 'agri_wine_chip_luxury'
  - 'agri_wine_barrel'
  - 'agri_brewing_terminal'
notes: '奢华瓶是唯一只看瓶级就判奢侈品的瓶子：代码里品质 5 分以上或瓶级为奢华都会加 LUXURY_ITEM；空瓶价格 65 对 750 mL（据 AgriWineItems.cs:408-419）。'
---
