---
item_id: 'ce_repair_kit_t4'
mod: 'CyberElectronics'
usage:
  - type: 'drag-target'
    text: '唯一能按原价修绝密部件的套组;绝密部件多为系数 1.0 的主板、屏幕、芯片与外壳,从 0 修满正好耗掉一整份 100 点.'
    source: '据 CyberElectronics.decompiled.cs:70096-70100、71134-71160'
  - type: 'use'
    text: '修好的部件要装回原位才算整机:屏幕装进外壳、芯片装进主板,排线装回后整机才接通;损坏的部件不能直接拿去强化.'
    source: '据 CyberElectronics.decompiled.cs:72586-72630、63700-63780'
  - type: 'craft'
    text: '自己打印要绝密维修套组打印芯片:每份耗塑料 40、金属 40、电 4,是四档里材料最贵的一条配方;双倍打印下同样一份耗材出 2 份.'
    source: '据 CyberElectronics.decompiled.cs:51106-51120、50764-50795'
sources:
  - source: '组件打印机'
    detail: '装入绝密档芯片后才能选这条配方,芯片打完可取回;材料与耗电会随材料节约、回收增益和机器效率降低.(据 CyberElectronics.decompiled.cs:51106-51120、84438-84500)'
  - source: '分区供货商'
    detail: '四档套组都在组件货单范围内,下层翻新商与上层零件工具商都可能带;满点价 84,用剩按点数折算.(据 CyberElectronics.decompiled.cs:89220-89265、71168-71175)'
related:
  - 'ce_repair_kit_t3'
  - 'ce_repair_kit_t2'
  - 'ce_printer_module_t4'
  - 'ce_phone_mainboard_brand'
notes: '价值 84,占 2×2,100 点容量;四档最贵,绝密打印芯片本身标价 960,是套组的十一倍多.(据 CyberElectronics.Content.components.json:39-48;CyberElectronics.Content.printer-modules.json:36-45)'
---
