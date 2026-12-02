---
item_id: 'gsx_chip_carbine'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进 3D 打印机的芯片槽并通电：进度 110，一次消耗 3 块金属锭，做出 1 个远瞻打印框架；打印机必须同时装着金属打印模组与数控模组，缺一个就不开工。'
    source: '据 Printing.cs:67-75、Printing.cs:214-234'
  - type: 'use'
    text: '每多装一枚批量数控模组，同一次打印就多出一个框架、材料不变；打印机输出槽放不下的框架会移到店铺里，店铺也放不下就压在机器里等空位。'
    source: '据 FinishPrintingPatch.cs:100-150、Production.cs:122、zh.csv:204'
  - type: 'limit'
    text: '带 PRINTER_CHIP_TAG 与 PRINTER_FRAME_CHIP_TAG，占 1×1；这类框架芯片只认金属打印与数控两个模组，光有塑料打印流程不出货。'
    source: '据 Printing.cs:220-223'
sources:
  - source: '维克丝的军械库'
    detail: '合同 III 且三级资格到位后才挂板，基准价 1150；芯片属于折扣范围内的货，订单簿与「黑市人脉」的让利对它有效。（据 NightShop.cs:138、NightShop.cs:309-313、NightShop.cs:550-609）'
related:
  - 'gsx_carbine_frame'
  - 'gsx_carbine'
  - 'gsx_module_cnc_series'
  - 'gsx_chip_pouch'
notes: '基础价 950、占 1×1，贴图沿用原版 Items/items_tool/printer_chip_pistol（据 Printing.cs:72、Printing.cs:216）。这是金属路线里最贵的一张：950 的芯片加 3 块金属锭换 220 的框架，靠批量数控模组摊薄才划得来。'
---
