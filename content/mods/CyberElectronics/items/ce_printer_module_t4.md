---
item_id: 'ce_printer_module_t4'
mod: 'CyberElectronics'
usage:
  - type: 'craft'
    text: '插进组件打印机的芯片槽后可选绝密维修套组配方:每份耗塑料 40、金属 40、电 4,是四档配方里最重的一条;芯片可反复取回.'
    source: '据 CyberElectronics.decompiled.cs:51030-51060、51106-51120'
  - type: 'craft'
    text: '在强化台上从 1 级练到 40 级,满级封顶,没有下一档可升;等级越高成功率越低,每次尝试耗 1 份强化剂或保险剂,并扣基础 4 点电.'
    source: '据 CyberElectronics.decompiled.cs:38870-38960、37029-37060'
  - type: 'process'
    text: '双倍打印下同样一份耗材出 2 份绝密套组;打印出件时会把机器面板的品质加成与随机种子写进材料,所以同一张芯片在不同机器上打出的成色不同.'
    source: '据 CyberElectronics.decompiled.cs:50764-50805'
sources:
  - source: '组件强化台升档'
    detail: '把尖端维修套组打印芯片练到 30 级上限后升成本芯片;强化记录会写进芯片本身,读档后仍在.(据 CyberElectronics.decompiled.cs:39022-39045;CyberElectronics/Items.cs:200-203)'
    probability: '等级练满后升 1 档'
related:
  - 'ce_printer_module_t3'
  - 'ce_printer_module_t2'
  - 'ce_3d_printer'
  - 'ce_repair_kit_t4'
  - 'ce_insurance_reagent'
notes: '价值 960,占 1×1,MODULE 类,是四张芯片里最贵的一张;满 40 级后不能再升档,只能继续用来打印.(据 CyberElectronics.Content.printer-modules.json:36-45;CyberElectronics.decompiled.cs:38874-38882)'
---
