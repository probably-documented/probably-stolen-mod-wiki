---
item_id: 'pcrepair.collection.e5_2666v3'
mod: 'pcexpansion'
usage:
  - type: 'use'
    text: '只装服务器：T3 CPU、算力 25、45W，满性能要凑够 32GB 内存；装进服务器机箱后随租约一起出租。'
    source: '据 CollectionHardwareProfiles.cs:19、CollectionHardwareProfiles.cs:42-50、ServerRoomCapacity.cs:181、zh.csv:38'
  - type: 'showcase'
    text: '放进展位后，新签租约的毛收入 +5%，加成写进合同；所有受益合同结束前不能取出，展位面板会列出相关合同数与最后到期日。'
    source: '据 CollectionBenefits.cs:86-96、CollectionRoom.cs:9-31、zh.csv:38、zh.csv:64-66'
  - type: 'limit'
    text: '陈列与实装互斥：装进服务器前先从展位取回；取出时如果还有受益合同没结束会被拒绝。'
    source: '据 ServerRoomMiningModel.cs:176-180、CollectionRoom.cs:9-31'
sources:
  - source: '拾荒'
    detail: '第 5 天起每次拾荒有 10% 机会直接出完整的 E5，当天最多拾荒 3 次，累计第 10 次有效机会保底；开箱与读档都不重抽（据 CollectionEarningRules.cs:48-64、CollectionProgress.cs:236-256、zh.csv:36）。'
    probability: '每次拾荒 10%，第 10 次有效机会保底'
related:
  - 'pcrepair.collection.bridal_miku'
  - 'pcrepair.collection.doctor_machine'
  - 'pcrepair.server_case_t4'
  - 'pcrepair.component_ram_t4'
notes: '基价 0、占 2×2；藏品受保护，不能作为材料消耗；加成只在新签租约时写入，已签的旧合同不重算（据 CollectionCatalog.cs:40、CollectionItemDefinitions.cs:203-205、CollectionBenefits.cs:86-96、zh.csv:38）。'
---
