---
item_id: 'agri_wine_bottle_fine'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'seal'
    text: '空瓶容量 750 mL：放进酿酒终端的输出格按「封装酒瓶」，或放进酒桶的酒瓶格按「批量封装」，每瓶消耗 750 mL 同种酒液，封好后变成那款酒的成酒'
    source: '据 AgriWineItems.cs:172-181;AgriWineTerminal.cs:1021-1026;AgriWineItems.cs:289-322'
  - type: 'premium'
    text: '高级瓶让这瓶酒的售价 +20%，瓶身与酒名按酒的配方和品质重设；品质 5 分以上或奢华瓶装的成酒会额外算作奢侈品'
    source: '据 AgriWineItems.cs:177-181,402-421'
  - type: 'empty'
    text: '空瓶只装一种酒，封好之后就不能再当空瓶重复灌装；没封过的空瓶不能当酒杯直接喝'
    source: '据 AgriWineItems.cs:80-87,384-400'
sources:
  - source: '3D 打印'
    detail: '用高级酒瓶打印芯片在 3D 打印机里制作，另需 3D 打印塑料×1、金属锭×1；芯片在解锁批量酿酒后向酿酒师购买（据 AgriWineItems.cs:31-51,140-155;AgriWineAccess.cs:43,97-104）'
  - source: '售价与占格'
    detail: '价格 32、占 1×4 格、空瓶不带品类，封口后才按酒水或奢侈品归类（据 AgriWineItems.cs:177,196,384-400）'
related:
  - 'agri_wine_bottle_luxury'
  - 'agri_wine_chip_fine'
  - 'agri_wine_barrel'
  - 'agri_brewing_terminal'
notes: '高级瓶 +20%、奢华瓶 +50%，两者容量都是 750 mL；空瓶价值 32 只是瓶价，成酒价格按酒液基础价、品质分和瓶级重算（据 AgriWineItems.cs:177-181,408-414）。'
---
