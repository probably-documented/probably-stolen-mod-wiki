---
item_id: 'ce_printer_module_t3'
mod: 'CyberElectronics'
usage:
  - type: 'craft'
    text: '插进组件打印机的 1×1 芯片槽后,面板里才会出现尖端维修套组配方:每份耗塑料 30、金属 30、电 4,成品落在 6×4 输出格,芯片本身不消耗.'
    source: '据 CyberElectronics.decompiled.cs:51030-51060、51106-51120'
  - type: 'process'
    text: '学会双倍打印后同一份耗材出 2 份尖端维修套组;材料节约、回收增益与耗电减免也照常作用在这条配方上.'
    source: '据 CyberElectronics.decompiled.cs:50764-50795、84438-84500'
  - type: 'craft'
    text: '在组件强化台上从 1 级练到 30 级,练满后升为绝密维修套组打印芯片;成功率从 1 级的 100% 起每 9 级减半,强化剂 ×1.25,大成功占成功率的 1/7,失败掉 1 级,放保险剂则维持原级.'
    source: '据 CyberElectronics.decompiled.cs:38870-38960、37020-37060、37940-38200'
sources:
  - source: '组件强化台升档'
    detail: '把精良维修套组打印芯片练到 20 级上限后升成本芯片,这是本档唯一的常规来源;供货商与商店都不卖 T2 以上的芯片.(据 CyberElectronics.decompiled.cs:39022-39045;CyberElectronics/Catalog.cs:234-254)'
    probability: '等级练满后升 1 档'
related:
  - 'ce_printer_module_t2'
  - 'ce_printer_module_t4'
  - 'ce_3d_printer'
  - 'ce_repair_kit_t3'
  - 'ce_component_upgrade_station'
notes: '价值 480,占 1×1,MODULE 类;只决定打印档位,不决定成品品质,品质随机器面板的品质加成走.(据 CyberElectronics.Content.printer-modules.json:25-34;CyberElectronics.decompiled.cs:50795-50805)'
---
