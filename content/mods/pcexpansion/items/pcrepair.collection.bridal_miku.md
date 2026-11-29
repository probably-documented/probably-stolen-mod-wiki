---
item_id: 'pcrepair.collection.bridal_miku'
mod: 'pcexpansion'
usage:
  - type: 'use'
    text: '装进矿机当显卡：T5、32GB、190W；稳收池里按同算法、同模式的 5090 基准 5 倍算力，浮动池只有 1 倍，32GB 才够高显存币的下限。'
    source: '据 CollectionHardwareProfiles.cs:16、ServerRoomMiningModel.cs:168-180、ServerRoomMiningModel.cs:215-230、zh.csv:30'
  - type: 'showcase'
    text: '放进展位陈列时，全场稳收池矿机算力 +5%；陈列和实装不能同时占用，装进机器前要先从展位取回。'
    source: '据 CollectionBenefits.cs:38-44、CollectionBenefits.cs:245-250、CollectionRoom.cs:33-46、zh.csv:30'
  - type: 'limit'
    text: '同一张卡不能同时出现在展位和矿机里：放进展位前先从机器拆下，装进机器前先从展位取回；矿机里还要有一张合格显卡才会开机。'
    source: '据 ServerRoomMiningModel.cs:176-180、ServerRoomMiningModel.cs:233、CollectionBenefits.cs:245-250'
sources:
  - source: '新 T5 破损机箱（盲盒）'
    detail: '已取得 RTX 6000 后，第 40 天起新取得的 T5 破损机箱在入手时就锁定奖励：5% 机会是花嫁卡，第 12 次有效机会保底；每只箱子只判一次，读档不重抽，没卖出的库存不计保底（据 CollectionEarningRules.cs:28-46、CollectionProgress.cs:216-232、zh.csv:28）。'
    probability: '每只新 T5 箱 5%，第 12 次有效机会保底'
related:
  - 'pcrepair.collection.rtx6000_ada'
  - 'pcrepair.collection.sponsor_4070'
  - 'pcrepair.collection.tactical_690'
  - 'pcrepair.mining_case_t5'
  - 'pcrepair.component_gpu_t5'
notes: '基价 0、占 2×4；藏品受保护，只能陈列或装机，不能作为材料消耗；箱内奖励在取得时锁定（据 CollectionCatalog.cs:36、CollectionItemDefinitions.cs:203-205、CollectionProgress.cs:216-232、zh.csv:28）。'
---
