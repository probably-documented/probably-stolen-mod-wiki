---
item_id: 'ce_repair_kit_t1'
mod: 'CyberElectronics'
usage:
  - type: 'drag-target'
    text: '拖到要修的手机部件上使用,主板也可以整机拖着套组修;每份 100 点,按「缺失完好度 × 部件系数」扣点,电池与摄像头 0.5、充电小板与排线 0.25、主板/屏幕/芯片/外壳 1.0.'
    source: '据 CyberElectronics.decompiled.cs:71134-71175'
  - type: 'process'
    text: '修稀有品质组件不跨档;拿去修精良、尖端或绝密部件时,每低一档点数需求翻倍、单点效力减半,点数不够就只修一部分,剩下的完好度不补.'
    source: '据 CyberElectronics.decompiled.cs:70096-70100、71160-71175'
  - type: 'limit'
    text: '四档里最便宜的一档,满点基础价 24;用掉一部分后套组还在,售价按剩余点数比例下调,所以半份的卖价也会跟着降.'
    source: '据 CyberElectronics.decompiled.cs:71168-71175;CyberElectronics.Content.components.json:3-12'
sources:
  - source: '组件打印机'
    detail: '装入稀有维修套组打印芯片后可选这档配方:每份耗塑料 10、金属 10、电 4,芯片可反复取回,不会被消耗.(据 CyberElectronics.decompiled.cs:51106-51120、51030-51060)'
  - source: '分区供货商'
    detail: '下层翻新商与上层零件工具商按组件货单供货,套组能在他们的货单里买到.(据 CyberElectronics.decompiled.cs:89220-89265)'
related:
  - 'ce_repair_kit_t2'
  - 'ce_repair_kit_t4'
  - 'ce_printer_module_t1'
  - 'ce_phone_mainboard'
notes: '价值 24,占 2×2,一份提供 100 点维修容量;四档套组容量相同,差别只在能无惩罚修复的品质档次.(据 CyberElectronics.Content.components.json:3-12;CyberElectronics.decompiled.cs:70013)'
---
