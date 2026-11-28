---
item_id: 'agri_wine_chip_barrel'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'print'
    text: '插进 3D 打印机（带打印芯片标记），再补 4 块金属锭（metal_ingot）、2 根线缆（wire）、4 份金属螺丝（nuts_metal），打印进度 12 后出 1 件酒桶（agri_wine_barrel）'
    source: '据 AgriWineItems.cs:31-51；AgriWineItems.cs:140-150'
  - type: 'use'
    text: '打出的酒桶装 30 L 酒，桶内有 45 个瓶位：终端「灌入酒桶」把成品酒倒进去，之后每夜自动陈化 1 天，点「批量封装」按每瓶 750 mL 一次封满桶里的空瓶'
    source: '据 AgriWineItems.cs:252-284；AgriWineItems.cs:289-322；AgriWineItems.cs:351-362；AgriWineBatch.cs:8-12'
  - type: 'limit'
    text: '酒桶不接受手工倒进倒出，只能用终端或桶上的按钮；往已有别的酒的桶里灌会先提示串味，要再点一次确认，确认后整桶按混合处理'
    source: '据 AgriWinePreserveKegPatch.cs:8-18；AgriWineTerminal.cs:1001-1019'
sources:
  - source: '退休酿酒师的货架'
    detail: '开通「批量酿酒」之后，退休酿酒师把酒桶、高级酒瓶、奢华酒瓶三款打印芯片和酿酒终端一起上架；普通酒瓶芯片不在货架上（据 AgriWineAccess.cs:43；AgriWineAccess.cs:91-104）'
related:
  - 'agri_wine_chip_standard'
  - 'agri_wine_chip_fine'
  - 'agri_wine_chip_luxury'
  - 'agri_wine_barrel'
  - 'agri_wine_bottle_fine'
  - 'agri_wine_bottle_luxury'
  - 'agri_brewing_terminal'
notes: '桶里同种酒可以合批，混进另一种酒整桶变「串味酒液」，品质归零、不能再装瓶（据 AgriWineBatch.cs:107-114；AgriWineBatch.cs:34-44）。'
---
