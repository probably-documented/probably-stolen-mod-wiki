---
item_id: 'gsx_press_22'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进打印机芯片槽：进度 20，只吃 1 块废金属，完成时出 3 发复装 .22；四枚复装机芯片里只有它不要求打印模组。'
    source: '据 Workshop.cs:751、Workshop.cs:757-776'
  - type: 'limit'
    text: '打印机模块栏里每装一个弹药批量模组（gsx_module_ammo_batch），完成时再额外补 2 发；模组叠加时按个数累加，跟着芯片的产量一起落地。'
    source: '据 FinishPrintingPatch.cs:21-53、Production.cs:30-36'
  - type: 'process'
    text: '产出的复装 .22 喂 .22 口径的枪：蝰蛇、大黄蜂、五七；口径标签 22，弹种为普通弹。'
    source: '据 Ammo.cs:19、Guns.cs:109、Guns.cs:112、Guns.cs:119'
sources:
  - source: '维克丝军械库'
    detail: '库存等级 0 的货，标价 330；芯片带 PRINTER_CHIP_TAG，不受「折后价不低于价值 1.2 倍」的限制，订单簿与黑市人脉的折扣都吃得到。（据 NightShop.cs:128、NightShop.cs:303-330、NightShop.cs:550-609）'
related:
  - 'gsx_press_10'
  - 'gsx_ammo_22_reload'
  - 'gsx_module_ammo_batch'
  - 'gsx_chip_pocket_pistol'
notes: '价值 260、占 1×1；芯片带 PRINTER_CHIP_TAG，四枚复装机共用 gsx_press_chip 图标（据 Workshop.cs:758-776）。除了军械库货板没有别的来路：快递订料、弹药箱与零件箱的表里都不含芯片（据 VexPhone.cs:288-303、Crates.cs:18-66）。'
---
