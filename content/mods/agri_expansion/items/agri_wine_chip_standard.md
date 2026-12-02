---
item_id: 'agri_wine_chip_standard'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'print'
    text: '插进 3D 打印机（带打印芯片标记），再放 2 份废金属（scrap_metal），打印进度 12 后出普通酒瓶（原版 wine_bottle）'
    source: '据 AgriWineItems.cs:31-51；AgriWineItems.cs:140-150'
  - type: 'use'
    text: '打出的普通酒瓶就是原版那只 750 mL 酒瓶：装水后放进 1 份酵母或酒曲、2 个同种作物可以单瓶发酵，也可以当终端的输出容器，把成品酒灌进去封装'
    source: '据 AgriWineBottleStartPatch.cs:20-88；AgriWineTerminal.cs:1021-1025'
  - type: 'limit'
    text: '批量封装只认空瓶（没装酒、也没在发酵的瓶），每瓶扣 750 mL 同种酒液；酒液不够或瓶里有别的东西就停手'
    source: '据 AgriWineItems.cs:80-87；AgriWineItems.cs:289-322；AgriWineBatch.cs:8'
sources:
  - source: '「批量酿酒」奖励'
    detail: '购买「批量酿酒」升级（前置原版酿酒师，费用为原版解锁价的 1.5 倍）后，随酿酒终端一起自动发放一枚，并打上奖励标记防止重复发；酿酒师的货架上不卖这一款（据 AgriWineAccess.cs:32-45；AgriWineAccess.cs:55-89；AgriWineAccess.cs:97-104）'
    probability: '必定（每次解锁只发一枚，已有同类奖励就不再发）'
related:
  - 'agri_wine_chip_barrel'
  - 'agri_wine_chip_fine'
  - 'agri_wine_chip_luxury'
  - 'agri_wine_barrel'
  - 'agri_wine_bottle_fine'
  - 'agri_wine_bottle_luxury'
  - 'agri_brewing_terminal'
notes: '普通瓶封装后没有酒瓶加价（倍率 1.0），想要加价得换高级瓶或奢华瓶；单瓶发酵的夜数是终端的一半（据 AgriWineBatch.cs:147-155；AgriWineBottleStartPatch.cs:76）。'
---
