---
item_id: 'ce_repair_kit_t3'
mod: 'CyberElectronics'
usage:
  - type: 'drag-target'
    text: '拖到手机上修部件,主板可以整机拖着套组用;屏幕、芯片、外壳、主板这些系数 1.0 的部件,缺失多少点就扣多少点.'
    source: '据 CyberElectronics.decompiled.cs:71134-71160'
  - type: 'use'
    text: '外壳从 0 修满要 100 点,正好用掉一份;把外壳完好度修到 90 以上,手机的二手标记会自动消失,报价里的 -50 也随之取消.'
    source: '据 CyberElectronics.decompiled.cs:25920-25937;FeatureRules.cs:59-79'
  - type: 'craft'
    text: '装入尖端维修套组打印芯片后可打印这档:每份耗塑料 30、金属 30、电 4,芯片不消耗;打印成品会继承机器面板的品质加成.'
    source: '据 CyberElectronics.decompiled.cs:51106-51120、50795-50805'
sources:
  - source: '组件打印机'
    detail: '把这档芯片插进 1×1 芯片槽后可选尖端维修套组配方,成品从 6×4 输出格取出;学会双倍打印后一次出 2 份.(据 CyberElectronics.decompiled.cs:51106-51120、50764-50795)'
  - source: '分区供货商'
    detail: '套组属于组件货单,下层翻新商与上层零件工具商都可能带;满点价 64,余量按点数折价.(据 CyberElectronics.decompiled.cs:89220-89265、71168-71175)'
related:
  - 'ce_repair_kit_t2'
  - 'ce_repair_kit_t4'
  - 'ce_printer_module_t3'
  - 'ce_phone_mainboard_brand'
notes: '价值 64,占 2×2,100 点容量;修尖端部件不吃跨档惩罚,修精良与稀有部件也不会更贵.(据 CyberElectronics.Content.components.json:27-36;CyberElectronics.decompiled.cs:70096-70100)'
---
