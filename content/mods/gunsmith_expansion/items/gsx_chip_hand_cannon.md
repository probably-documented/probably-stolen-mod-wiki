---
item_id: 'gsx_chip_hand_cannon'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进打印机的芯片槽过夜：进度 90，消耗 3 块金属锭，产出 1 个打桩机左轮打印框架；要求打印机里有金属打印模组和数控模组，少一个都不转动。'
    source: '据 Printing.cs:58-66、Printing.cs:214-234'
  - type: 'use'
    text: '框架出来后装一个枪械零件就成枪；框架本身价值 170、违禁 3 级，成枪的打桩机是三级枪，进她的买家或三级订单都按这个等级算。'
    source: '据 Printing.cs:203-211、zh.csv:178、Progression.cs:522-543'
  - type: 'limit'
    text: '占 1×1 的框架芯片；同一次只出一个框架，想批量只能靠批量数控模组，每枚模组每次加 1 个。'
    source: '据 Printing.cs:222、FinishPrintingPatch.cs:100-107'
sources:
  - source: '维克丝的军械库'
    detail: '合同 III 与三级资格都到位才上架，基准价 900；她的货是固定清单，条件满足时每晚都挂。（据 NightShop.cs:137、NightShop.cs:550-609、Progression.cs:65-76）'
related:
  - 'gsx_hand_cannon_frame'
  - 'gsx_hand_cannon'
  - 'gsx_module_cnc_series'
  - 'gsx_chip_pouch'
notes: '基础价 750、占 1×1（据 Printing.cs:63、Printing.cs:216）。六张框架芯片里它的打印进度排第二（90），材料是 3 块金属锭；芯片 750 对比打桩机本身 400 的价值接近两倍，胜在稳定出框架，散货还能等武器箱与上门的枪械卖家（据 Guns.cs:111、Crates.cs:70-86）。'
---
