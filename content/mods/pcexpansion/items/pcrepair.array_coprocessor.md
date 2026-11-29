---
item_id: 'pcrepair.array_coprocessor'
mod: 'pcexpansion'
usage:
  - type: 'use'
    text: '装进矿机的显卡位：每张把同机全部合格显卡的算力合计再乘 1.25，两张叠成 1.5625 倍。它本身不算合格显卡、不校验显存、也不计功耗；普通 T1–T5 矿机的显卡位是 1/2/3/4/6 个，博士原作是 10 个。'
    source: '据 ServerRoomMiningModel.cs:104、ServerRoomMiningModel.cs:108、ServerRoomMiningModel.cs:150、ServerRoomMiningModel.cs:200-202、ServerRoomMiningModel.cs:235'
  - type: 'limit'
    text: '只插协处理卡开不了机：矿机至少要有 1 张完好且合格的普通显卡，协处理卡只在已有算力上放大；全换成协处理卡时直接判为无可运行显卡。'
    source: '据 ServerRoomMiningModel.cs:233、ServerRoomCapacity.cs:168-174、zh.csv:1073'
sources:
  - source: '阿夜带货'
    detail: '拿到店铺产权后，阿夜从产权日第 8 天起每周带货一次（带赠品迁移的存档从次日算起）；每次补一张，基价 8000 C，成交价以议价为准，买下后当轮不再补货（据 CollectionShopRules.cs:15-24、CollectionShopRules.cs:27-32、CollectionShopRules.cs:55-60、CollectionBusinessRuntime.cs:2708）。'
related:
  - 'pcrepair.collection.doctor_machine'
  - 'pcrepair.collection.doctor_machine_broken'
  - 'pcrepair.mining_case_t5'
  - 'pcrepair.component_gpu_t5'
notes: '基价 8000 C、占 2×4；PCREPAIR_COMPUTER_SUPPLIES，被动材料件，没有拆解或维修互动；描述里的 25% 乘在矿机合格显卡的总算力上，不是加在单卡上（据 HardwareItemDefinitions.cs:243-250、PassiveMaterialAttachment.cs:5-13、zh.csv:1074）。'
---
