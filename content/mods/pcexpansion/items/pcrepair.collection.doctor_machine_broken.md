---
item_id: 'pcrepair.collection.doctor_machine_broken'
mod: 'pcexpansion'
usage:
  - type: 'process'
    text: '送进工作间，在配件工作台选「处理 → 维修」，扣电子零件 40、线缆 20、金属螺丝 20、金属锭 10 修成完好件；修的是同一实物，身份和价值都不变。'
    source: '据 CollectionCatalog.cs:60-66、CollectionCatalog.cs:91-102、CollectionRepair.cs:9-67、zh.csv:33-34'
  - type: 'limit'
    text: '破损件不能装机、不能陈列：机架只收完好机体，展位也要完好的才计入；先修好再用。'
    source: '据 ServerRoomRackRules.cs:131-135、CollectionBenefits.cs:245-250'
sources:
  - source: '博士到店 / 夜间博士商店'
    detail: '第 40 天起，博士到店时或夜里的博士商店出售破损空机体，每个档期限购一件，基价 18,000 C，成交价以议价为准（据 CollectionShopRules.cs:15-24、CollectionShopRules.cs:50-53、CollectionShopRules.cs:63-78、zh.csv:32）。'
related:
  - 'pcrepair.collection.doctor_machine'
  - 'pcrepair.doctor_machine_production'
  - 'pcrepair.array_coprocessor'
  - 'pcrepair.mining_case_t5'
notes: '商店基价 18,000 C、占 5×3；每档限购一件破损空机体，修复要专用材料而不是普通机箱配方（据 CollectionShopRules.cs:15-24、CollectionShopRules.cs:63-78、CollectionBusinessRuntime.cs:2609-2610、CollectionCatalog.cs:60-66）。'
---
