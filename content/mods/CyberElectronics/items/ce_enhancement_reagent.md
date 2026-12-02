---
item_id: 'ce_enhancement_reagent'
mod: 'CyberElectronics'
usage:
  - type: 'use'
    text: '放进组件强化台的强化剂槽后,每次强化尝试自动消耗 1 份,当前成功率乘以 1.25;槽里没有药剂时按原成功率走.'
    source: '据 CyberElectronics.decompiled.cs:37014-37045、37970-38010'
  - type: 'process'
    text: '它只负责提高成功率,不负责保级:与保险剂同时放不冲突,失败时维持原级由保险剂那一槽决定.'
    source: '据 CyberElectronics.decompiled.cs:37940-38020'
  - type: 'sell'
    text: '属于 MATERIAL,单价 10;整叠留在仓库当强化耗材,比按材料价散卖更划算.'
    source: '据 CyberElectronics.Content.catalog.json:400-409'
sources:
  - source: '手机商店'
    detail: '「材料」分类每日上架 4 份,固定单价 10;材料类商品的每日库存按 4 件补.(据 CyberElectronics.decompiled.cs:78819、79711-79724、76544)'
    probability: '每日 4 份'
  - source: '手机维修用品商人'
    detail: '每周到店的维修用品商人固定带 5 份强化剂和 5 份保险剂,同一批货还有工具、T1 芯片与完整玻璃.(据 CyberElectronics.decompiled.cs:80227-80240、91100-91155)'
    probability: '每周 5 份'
related:
  - 'ce_insurance_reagent'
  - 'ce_component_upgrade_station'
  - 'ce_printer_module_t1'
  - 'ce_printer_module_t4'
notes: '价值 10,占 1×2;归类为 MATERIAL,不是工具;强化时按份扣除,不按整叠一次结算.(据 CyberElectronics.Content.catalog.json:400-409;CyberElectronics.decompiled.cs:37014、37970-38010)'
---
