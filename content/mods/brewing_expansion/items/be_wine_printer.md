---
item_id: 'be_wine_printer'
mod: 'brewing_expansion'
usage:
  - type: 'craft'
    text: '电源槽装入有电电池, 点打印按钮, 每次耗 20 kJ 产出 4 个原版空酒瓶, 直接放进 4×4 输出区; 空间或电量不足时不扣电、也不出半批'
    source: '据 WineBottlePrinter.cs:14-16,54-81,124-198;Localization/zh.csv:417'
  - type: 'use'
    text: '用 xuxu 传输线连到酿造桶, 两端顺序不限; 桶内的打印按钮会调用这台打印机, 用同一块电池、同样每批 4 瓶 20 kJ, 打出的瓶子直接进桶内空瓶区'
    source: '据 WineBottlePrinter.cs:106-122;Localization/zh.csv:417'
  - type: 'limit'
    text: '输出区只收没装过东西的原版空酒瓶, 别的物品放不进去; 打印目标只能是自己的输出区或相连酿造桶的空瓶区, 打印机本身要摆在自己店里'
    source: '据 WineBottlePrinter.cs:59-63,106-122,132-156'
sources:
  - source: '四十七的酿酒商店'
    detail: '夜晚开店时摆在货架坐标 3,0, 基础价 300; 每次进店补一台, 买走后要等下一趟（据 FormalShopLayout.cs:29;FormalShop.cs:283-320）'
related:
  - 'be_large_brewing_barrel'
  - 'be_xuxu_connection_pliers'
  - 'be_xuxu_basic_battery'
  - 'be_xuxu_water_bottle_printer'
notes: '价格 300, 占 2×3 格; 自带 1×2 电池槽与 4×4 输出区, 不产酒只产空瓶, 每批固定 4 瓶。(据 WineBottlePrinter.cs:14-16,54-63)'
---
