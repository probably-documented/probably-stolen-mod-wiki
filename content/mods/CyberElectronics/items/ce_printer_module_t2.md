---
item_id: 'ce_printer_module_t2'
mod: 'CyberElectronics'
usage:
  - type: 'process'
    text: '放进 3D 打印机的芯片槽，打印的是精良维修套组而不是稀有套组；每次同样消耗 1 个打印塑料，芯片可反复取回，学会双倍打印后一份耗材出 2 份。'
    source: '据 CyberElectronics.decompiled.cs:50768-50778、84438-84448、printer-modules.json:14-23'
  - type: 'process'
    text: '在组件强化台继续往上推：精良芯片 20 级封顶，到顶后再成功一次升为尖端（T3）并保留等级；失败降 1 级，保险剂可保住等级。每点一次消耗 1 份药剂与基础 4 点电。'
    source: '据 CyberElectronics.decompiled.cs:38933-38955、63648、37027-37055、CyberElectronics.Content.manual-v8.json:2'
sources:
  - source: '强化台（由 T1 升档）'
    detail: 'T2 不在任何货架，只能把 T1 芯片练到 10 级顶后继续成功强化得到；强化时物品编号、名称与价值会一起换成 ce_printer_module_t2（价值 240）。直接购买 T2 会被 PrinterModulePurchasePolicy 拦下。 (据 CyberElectronics.decompiled.cs:38933-38955、39014-39050、63648)'
related:
  - 'ce_printer_module_t1'
  - 'ce_printer_module_t3'
  - 'ce_3d_printer'
  - 'ce_component_upgrade_station'
  - 'ce_repair_kit_t2'
notes: '价值 240、占 1×1，类型 MODULE；20 级封顶，到顶后再成功才升 T3。芯片强化只提升档位与等级，不改变整套打印配方的耗材种类。 (据 printer-modules.json:14-23、CyberElectronics.decompiled.cs:63648、38895-38905)'
---
