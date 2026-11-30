---
item_id: 'ce_cleaning_brush'
mod: 'CyberElectronics'
usage:
  - type: 'use'
    text: '挂到工作间工具挂板后,把清洁刷拖到手机电路上的污渍;要求已经取下外壳且电路确实有污渍,否则不会生效.'
    source: '据 CyberElectronics.decompiled.cs:26626-26632、66818-66820'
  - type: 'process'
    text: '清掉污渍后手机会回到未检测状态,要重新用检测仪读一遍;污渍没清时整机性能乘 0.8,生成时约三成机会带污渍.'
    source: '据 CyberElectronics.decompiled.cs:64225、72355-72365'
  - type: 'limit'
    text: '它只管电路清洁,不负责取壳或读部件;取壳要吸盘,读部件要检测仪,拆件本身不需要它.'
    source: '据 CyberElectronics.decompiled.cs:26536-26640'
sources:
  - source: '手机商店'
    detail: '在手机「商店」的工具分类上架,工具类每周期只有 1 件库存.(据 CyberElectronics.decompiled.cs:79702-79726、80136-80142)'
    probability: '每周期 1 件'
  - source: '手机维修用品商人'
    detail: '每周到店的维修用品商人的固定货单里就有清洁刷,同一批货还带吸盘、撬片、检测仪、焊枪和药剂.(据 CyberElectronics.decompiled.cs:80136-80142、91100-91155)'
related:
  - 'ce_suction_cup'
  - 'ce_opening_pick'
  - 'ce_multimeter'
  - 'ce_heat_gun'
notes: '价值 25,占 3×1;六件维修工具之一,价值由数据表固定回 25,不随品质浮动.(据 CyberElectronics.Content.catalog.json:323-331;CyberElectronics/Items.cs:362-400)'
---
