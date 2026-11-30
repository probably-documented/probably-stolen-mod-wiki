---
item_id: 'ce_printer_module_t1'
mod: 'CyberElectronics'
usage:
  - type: 'process'
    text: '把芯片放进 3D 打印机的芯片槽，可打印稀有维修套组；每次打印消耗 1 个打印塑料（printer_plastic），芯片不消耗、打完可以取回。学会「双倍打印」后一份耗材出 2 份套组。'
    source: '据 CyberElectronics.decompiled.cs:50768-50778、84438-84448、printer-modules.json:3-12'
  - type: 'process'
    text: '也能放进组件强化台强化：稀有芯片 10 级封顶，到顶后再成功一次就升为精良（T2）芯片并保留等级；失败降 1 级（最低 1 级），放保险剂则失败不降级。成功率从 1 级的 100% 起每 9 级减半，强化剂再乘 1.25。'
    source: '据 CyberElectronics.decompiled.cs:37020-37055、38933-38955、63648、CyberElectronics.Content.manual-v8.json:2'
sources:
  - source: '手机维修用品商人（每周货单）'
    detail: '每周到货的维修用品清单固定带 1 张 T1 芯片，排在发货顺序第一位；手机采购里也有它，按周补货的每日货架可买到。 (据 CyberElectronics.decompiled.cs:80134、80227-80240、91225-91235、78819)'
related:
  - 'ce_printer_module_t2'
  - 'ce_3d_printer'
  - 'ce_component_upgrade_station'
  - 'ce_repair_kit_t1'
notes: '价值 120、占 1×1，类型 MODULE；强化等级写在名称下方，只影响升档，不改变本档配方。T2 到 T4 芯片不能购买，只能在强化台上从这一档一路升上去。 (据 printer-modules.json:3-12、CyberElectronics.decompiled.cs:39014-39050)'
---
