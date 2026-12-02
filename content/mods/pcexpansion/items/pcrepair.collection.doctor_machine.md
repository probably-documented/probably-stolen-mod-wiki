---
item_id: 'pcrepair.collection.doctor_machine'
mod: 'pcexpansion'
usage:
  - type: 'use'
    text: '当矿机机体用：T5、十个显卡位，占一个机位；整机和里面的卡都不占机房供电与散热容量，但实际电费与磨损照付。'
    source: '据 ServerRoomMachineCatalog.cs:58、ServerRoomMiningModel.cs:147-150、ServerRoomMiningModel.cs:238、zh.csv:34'
  - type: 'showcase'
    text: '修复后放进展位，机房供电与散热容量各 +10%；要取回时如果会让已签租约的预留不够，取回被拒绝。'
    source: '据 CollectionBenefits.cs:148-170、CollectionRoom.cs:9-31、zh.csv:34'
sources:
  - source: '修复破损原作'
    detail: '破损空机体在配件工作台走专用配方修成完好件：电子零件 40、线缆 20、金属螺丝 20、金属锭 10；修的是同一实物，修复前后价值不变（据 CollectionCatalog.cs:60-66、CollectionCatalog.cs:91-102、CollectionRepair.cs:9-67、zh.csv:34）。'
related:
  - 'pcrepair.collection.doctor_machine_broken'
  - 'pcrepair.doctor_machine_production'
  - 'pcrepair.array_coprocessor'
  - 'pcrepair.mining_case_t5'
notes: '基价 0、占 5×3；完好件只作机体或陈列，修复配方要多于普通机箱；修好后阿夜的货单才开始带量产型（据 CollectionCatalog.cs:60-66、CollectionRepair.cs:9-67、CollectionBusinessRuntime.cs:2843-2854）。'
---
