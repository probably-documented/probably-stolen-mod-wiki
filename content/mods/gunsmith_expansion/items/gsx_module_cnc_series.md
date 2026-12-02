---
item_id: 'gsx_module_cnc_series'
mod: 'gunsmith_expansion'
usage:
  - type: 'drag-target'
    text: '装进 3D 打印机的模组槽:初始化成打印机模组,性能 −50、效率 −50,是三个模组里压速度最狠的一个;它只认打印机,和另一件“计算机数控模组”不是同一样东西。'
    source: '据 GunsmithExpansion/Production.cs:122、GunsmithExpansion/Production.cs:147-157'
  - type: 'use'
    text: '每装一个,框架芯片结算时多出 1 个框架,金属锭与耗材的消耗不变;装三个就一次出四份,但机器的速度也被扣三份。'
    source: '据 GunsmithExpansion/FinishPrintingPatch.cs:89-113'
  - type: 'use'
    text: '多出来的框架先塞输出槽,装不下就放进你的店里;店里也放不下才留在打印机里,进度条顶满,等下一晚腾出空位再吐出来。'
    source: '据 GunsmithExpansion/FinishPrintingPatch.cs:114-155、GunsmithExpansion/FinishPrintingPatch.cs:70-80'
  - type: 'limit'
    text: '它只对带 PRINTER_FRAME_CHIP_TAG 的框架芯片生效:打配件、打塑料整枪、复装子弹时都不触发,那些路线装它只是白白拖速度。'
    source: '据 GunsmithExpansion/FinishPrintingPatch.cs:88-100、GunsmithExpansion/Printing.cs:214-234'
sources:
  - source: '维克丝的军械库'
    detail: '库存等级 3,合同 III 与对应资格到位才上板;基准价 840,本体价值 600,是三条打印机模组里最贵的一条。(据 GunsmithExpansion/NightShop.cs:127、GunsmithExpansion/NightShop.cs:548-609)'
related:
  - 'gsx_module_nozzle'
  - 'gsx_module_ammo_batch'
  - 'gsx_carbine_frame'
  - 'gsx_chip_carbine'
notes: '单价 600、占 1×4,MODULE 品类(据 GunsmithExpansion/Production.cs:122);框架芯片本身还要金属打印模组和计算机数控模组两件前置,这条只负责加产量(据 GunsmithExpansion/Printing.cs:222-223);堆到打印速度归零时机器整夜不出活,只能取下一件(据 GunsmithExpansion/PrinterCycle.cs:438-464)。'
---
