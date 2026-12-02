---
item_id: 'gsx_press_10'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进打印机芯片槽：进度 30，吃 2 块废金属，完成时出 4 发复装 10 毫米；打印机必须带金属打印模组（Metal Printing Module）。'
    source: '据 Workshop.cs:752、Workshop.cs:757-776、Printing.cs:36'
  - type: 'limit'
    text: '打印机模块栏里每装一个弹药批量模组（gsx_module_ammo_batch），完成时再额外补 2 发；这是它把单轮 4 发再往上堆的唯一办法。'
    source: '据 FinishPrintingPatch.cs:21-53、Production.cs:30-36'
  - type: 'process'
    text: '产出的 10 毫米复装弹喂 10 毫米口径的枪：哨兵10、远瞻、Malorian、极光、斗牛犬、炸鸡、守卫10。'
    source: '据 Ammo.cs:20、Guns.cs:111、Guns.cs:114-118、Guns.cs:120'
sources:
  - source: '维克丝军械库'
    detail: '库存等级 2，要合同 II 与二级资格，标价 480；芯片带 PRINTER_CHIP_TAG，订单簿与黑市人脉的折扣对它生效。（据 NightShop.cs:129、NightShop.cs:303-330、NightShop.cs:550-609）'
related:
  - 'gsx_press_45'
  - 'gsx_ammo_10_reload'
  - 'gsx_module_ammo_batch'
  - 'gsx_ammo_10_steel'
notes: '价值 380、占 1×1；四枚复装机里单轮产量最高（4 发），代价是要备一块原版金属打印模组——她店里卖 printer_module_metal，标价 450（据 Workshop.cs:752、NightShop.cs:119）。'
---
