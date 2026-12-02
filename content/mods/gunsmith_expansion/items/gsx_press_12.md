---
item_id: 'gsx_press_12'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进打印机芯片槽：进度 30，吃 1 卷 3D 打印耗材加 2 块废金属，完成时出 2 发 12 号霰弹；打印机必须带金属打印模组，四枚里只有它同时吃塑料和废金属。'
    source: '据 Workshop.cs:754、Workshop.cs:757-776、Printing.cs:36'
  - type: 'limit'
    text: '打印机模块栏里每装一个弹药批量模组（gsx_module_ammo_batch），完成时再额外补 2 发，正好补回单轮 2 发的产量。'
    source: '据 FinishPrintingPatch.cs:21-53、Production.cs:30-36'
  - type: 'process'
    text: '产出的 12 号霰弹喂喇叭管霰弹枪与破暴防暴枪；口径标签 12，塞进管状弹仓。'
    source: '据 Ammo.cs:23、Guns.cs:110、Guns.cs:121、Guns.cs:65-69'
sources:
  - source: '维克丝军械库'
    detail: '库存等级 3，要合同 III 与三级资格，标价 510；芯片带 PRINTER_CHIP_TAG，折扣对它生效。（据 NightShop.cs:131、NightShop.cs:303-330、NightShop.cs:550-609）'
related:
  - 'gsx_press_45'
  - 'gsx_ammo_12'
  - 'gsx_slug_gun'
  - 'gsx_riot_gun'
  - 'gsx_module_ammo_batch'
notes: '价值 400、占 1×1；12 号弹药本身也是 3 级货（标价 52），弹药箱与快递清单都不含它，所以这枚芯片基本是霰弹的稳定来路（据 NightShop.cs:84、NightShop.cs:131、Crates.cs:18-28、VexPhone.cs:288-303）。'
---
