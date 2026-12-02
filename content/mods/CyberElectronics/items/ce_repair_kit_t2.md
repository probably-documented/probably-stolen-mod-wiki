---
item_id: 'ce_repair_kit_t2'
mod: 'CyberElectronics'
usage:
  - type: 'drag-target'
    text: '拖到要修的部件上使用,每份 100 点按实际修复扣点;部件系数不变,电池与摄像头每次只按一半缺失值扣点,充电小板与排线按四分之一.'
    source: '据 CyberElectronics.decompiled.cs:71134-71160'
  - type: 'process'
    text: '修精良与稀有部件都不跨档;修尖端、绝密部件时每低一档点数翻倍、效力减半,一件绝密部件从损坏修满要耗掉多份.'
    source: '据 CyberElectronics.decompiled.cs:70096-70100、71160-71175'
  - type: 'craft'
    text: '自己打印这档套组要精良维修套组打印芯片:每份耗塑料 20、金属 20、电 4;精良芯片只能靠强化台从稀有芯片练上来,不能直接买.'
    source: '据 CyberElectronics.decompiled.cs:51106-51120、39022-39045'
sources:
  - source: '组件打印机'
    detail: '芯片槽里插精良维修套组打印芯片后,面板里才会出现这档配方;打印成品落在 6×4 输出格,芯片可反复取回.(据 CyberElectronics.decompiled.cs:51106-51120、51030-51060)'
  - source: '分区供货商'
    detail: '下层翻新商与上层零件工具商的组件货单里能刷到套组;满点价 44,用剩后按剩余点数折算.(据 CyberElectronics.decompiled.cs:89220-89265、71168-71175)'
related:
  - 'ce_repair_kit_t1'
  - 'ce_repair_kit_t3'
  - 'ce_printer_module_t2'
  - 'ce_phone_mainboard_brand'
notes: '价值 44,占 2×2,100 点维修容量;比稀有套组贵 20,换来的是修精良部件时不吃跨档惩罚.(据 CyberElectronics.Content.components.json:15-24;CyberElectronics.decompiled.cs:70096-70100)'
---
