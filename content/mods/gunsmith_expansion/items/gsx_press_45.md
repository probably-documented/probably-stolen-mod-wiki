---
item_id: 'gsx_press_45'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进打印机芯片槽：进度 30，吃 2 块废金属，完成时出 2 发 .45 AFP；打印机必须带金属打印模组。'
    source: '据 Workshop.cs:753、Workshop.cs:757-776、Printing.cs:36'
  - type: 'limit'
    text: '打印机模块栏里每装一个弹药批量模组（gsx_module_ammo_batch），完成时再额外补 2 发，等于把单轮 2 发翻一倍。'
    source: '据 FinishPrintingPatch.cs:21-53、Production.cs:30-36'
  - type: 'process'
    text: '产出的 .45 只有打桩机左轮吃这一型；口径 45，压进左轮弹巢即可。'
    source: '据 Ammo.cs:22、Guns.cs:113、Guns.cs:65-69'
sources:
  - source: '维克丝军械库'
    detail: '库存等级 2，要合同 II 与二级资格，标价 510；芯片带 PRINTER_CHIP_TAG，折扣对它生效。（据 NightShop.cs:130、NightShop.cs:303-330、NightShop.cs:550-609）'
related:
  - 'gsx_press_12'
  - 'gsx_ammo_45'
  - 'gsx_hand_cannon'
  - 'gsx_module_ammo_batch'
notes: '价值 400、占 1×1；和 12 号芯片同为 510，但 12 号是 3 级货、它是 2 级货，早期更容易拿到（据 NightShop.cs:130-131、Workshop.cs:753-754）。'
---
