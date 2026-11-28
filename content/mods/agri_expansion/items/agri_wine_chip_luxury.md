---
item_id: 'agri_wine_chip_luxury'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'print'
    text: '插进 3D 打印机（带打印芯片标记），再放 2 份 3D 打印耗材（printer_plastic）、2 块金属锭（metal_ingot）、2 份玻璃碎片（glass_shard），打印进度 12 后出 1 只奢华酒瓶（agri_wine_bottle_luxury）'
    source: '据 AgriWineItems.cs:31-51；AgriWineItems.cs:140-150'
  - type: 'use'
    text: '奢华酒瓶占 1×4 格、装 750 mL；封好的酒按 +50% 计价（酒瓶倍率 1.5），空瓶本身也值 65'
    source: '据 AgriWineItems.cs:172-181；AgriWineItems.cs:193-197；AgriWineBatch.cs:147-160'
  - type: 'limit'
    text: '奢华瓶装的酒一律另算奢侈品，不要求品质到 5 分；品质 5 分以上的酒即使装普通瓶也算奢侈品'
    source: '据 AgriWineItems.cs:402-421'
sources:
  - source: '退休酿酒师的货架'
    detail: '开通「批量酿酒」之后，退休酿酒师把酒桶、高级酒瓶、奢华酒瓶三款打印芯片和酿酒终端一起上架；普通酒瓶芯片不在货架上（据 AgriWineAccess.cs:43；AgriWineAccess.cs:91-104）'
related:
  - 'agri_wine_chip_barrel'
  - 'agri_wine_chip_standard'
  - 'agri_wine_chip_fine'
  - 'agri_wine_bottle_luxury'
  - 'agri_wine_bottle_fine'
  - 'agri_wine_barrel'
  - 'agri_brewing_terminal'
notes: '瓶子越贵，同一批酒的差价越明显：+50% 是乘在品质倍率之后，向下取整，所以低品质分的酒换奢华瓶也卖不出高价（据 AgriWineBatch.cs:122-160）。'
---
