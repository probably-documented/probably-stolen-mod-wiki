---
item_id: 'agri_wine_chip_fine'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'print'
    text: '插进 3D 打印机（带打印芯片标记），再放 1 份 3D 打印耗材（printer_plastic）与 1 块金属锭（metal_ingot），打印进度 12 后出 1 只高级酒瓶（agri_wine_bottle_fine）'
    source: '据 AgriWineItems.cs:31-51；AgriWineItems.cs:140-150'
  - type: 'use'
    text: '高级酒瓶占 1×4 格、装 750 mL；封好的酒按 +20% 计价（酒瓶倍率 1.2），空瓶本身也值 32'
    source: '据 AgriWineItems.cs:172-181；AgriWineItems.cs:193-197；AgriWineBatch.cs:147-160'
  - type: 'limit'
    text: '加价只作用在售价上，不改酒的品质分；同一批酒灌进不同档次的瓶，各自按瓶档次算钱'
    source: '据 AgriWineItems.cs:402-421；AgriWineBatch.cs:157-160'
sources:
  - source: '退休酿酒师的货架'
    detail: '开通「批量酿酒」之后，退休酿酒师把酒桶、高级酒瓶、奢华酒瓶三款打印芯片和酿酒终端一起上架；普通酒瓶芯片不在货架上（据 AgriWineAccess.cs:43；AgriWineAccess.cs:91-104）'
related:
  - 'agri_wine_chip_barrel'
  - 'agri_wine_chip_standard'
  - 'agri_wine_chip_luxury'
  - 'agri_wine_bottle_fine'
  - 'agri_wine_bottle_luxury'
  - 'agri_wine_barrel'
  - 'agri_brewing_terminal'
notes: '高级瓶只是装酒的容器，瓶位和普通瓶一样按 750 mL 计；要更贵的档次得用奢华瓶的 +50%（据 AgriWineBatch.cs:147-155）。'
---
