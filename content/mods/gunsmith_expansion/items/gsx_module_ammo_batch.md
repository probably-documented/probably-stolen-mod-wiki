---
item_id: 'gsx_module_ammo_batch'
mod: 'gunsmith_expansion'
usage:
  - type: 'drag-target'
    text: '装进 3D 打印机的模组槽:物品初始化成打印机模组(MODULE_TYPE_PRINTER),性能 −30、效率 −50,只能给打印机用,装到别的机器上不生效。'
    source: '据 GunsmithExpansion/Production.cs:124、GunsmithExpansion/Production.cs:147-157'
  - type: 'use'
    text: '每装一个,复装机芯片打完时就多追加 2 盒子弹,废金属与耗材的消耗不变;装三个就多 6 盒,追加的数量按件数直接乘。'
    source: '据 GunsmithExpansion/FinishPrintingPatch.cs:24-47'
  - type: 'use'
    text: '追加的那几盒先塞进打印机的输出槽,塞不下就直接放进你的店里,不会卡在机器里;这条兜底只发生在复装机产出上。'
    source: '据 GunsmithExpansion/FinishPrintingPatch.cs:38-46'
  - type: 'limit'
    text: '它只认复装机芯片(gsx_press_22/10/45/12):打枪、打框架、打配件的芯片走别的分支,装多少件都不会多出货。'
    source: '据 GunsmithExpansion/FinishPrintingPatch.cs:21-30、GunsmithExpansion/Workshop.cs:736-754'
sources:
  - source: '维克丝的军械库'
    detail: '库存等级 1,合同 I 与对应资格到位就挂;基准价 420,本体价值只有 300,是货架最后一页的打印机扩展。(据 GunsmithExpansion/NightShop.cs:126、GunsmithExpansion/NightShop.cs:548-609)'
related:
  - 'gsx_module_cnc_series'
  - 'gsx_module_nozzle'
  - 'gsx_ammo_22_reload'
  - 'gsx_chip_pouch'
notes: '单价 300、占 1×4,MODULE 品类(据 GunsmithExpansion/Production.cs:124);性能和效率都是负数,叠得越多越慢越费电,叠到把打印速度压成 0 就不出活,夜里只留一条“模组把速度拖到了 0”的日志,想恢复得取下一件(据 GunsmithExpansion/PrinterCycle.cs:438-464);枪匠手册第 9 章也是这套说法(据 GunsmithExpansion/Guide.cs:144)。'
---
