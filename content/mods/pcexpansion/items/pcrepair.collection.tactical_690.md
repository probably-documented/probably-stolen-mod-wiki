---
item_id: 'pcrepair.collection.tactical_690'
mod: 'pcexpansion'
usage:
  - type: 'showcase'
    text: '放进收藏室第 4 个展位（展位索引 3）陈列时，全场处于超频模式的矿机算力 +5%；必须完好、曾取得、当前是根物件，破损或已装进机器都不计。'
    source: '据 CollectionCatalog.cs:39、CollectionBenefits.cs:62-70、CollectionBenefits.cs:245-250、zh.csv:129'
  - type: 'use'
    text: '也能当显卡实装进整机或矿机：按 T4 核心算力、8GB 显存、190W 结算；8GB 只够 8GB 显存下限的算法，16GB 下限的算法会直接判显存不足。'
    source: '据 CollectionHardwareProfiles.cs:18、ServerRoomMiningModel.cs:159-176、ServerRoomMiningModel.cs:215-230、zh.csv:129'
  - type: 'limit'
    text: '陈列与实装互斥：装进机器前先从展位取回，放回展位前先从机器拆下，同一张卡只能占其中一处。'
    source: '据 CollectionBenefits.cs:245-250、ServerRoomMiningModel.cs:176-180、zh.csv:277'
sources:
  - source: '修复破损件'
    detail: '拾到的破损 690 在配件工作台选「处理 → 维修」，交电子零件 ×6、线缆 ×3、金属螺丝 ×2，修好后换成完好件，占格与身份不变；完好件没有别的获取途径（据 CollectionCatalog.cs:53-58、CollectionRepair.cs:9-20、PartProcessing.cs:66-73、zh.csv:146）。'
related:
  - 'pcrepair.collection.tactical_690_broken'
  - 'pcrepair.collection.bridal_miku'
  - 'pcrepair.collection.sponsor_4070'
  - 'pcrepair.component_gpu_t4'
  - 'pcrepair.mining_case_t4'
notes: '基价 0、占 2×4；藏品受保护，不能当材料被配方消耗；陈列加成只在完好展出时计入，装进机器立刻失效（据 CollectionItemDefinitions.cs:203-205、CollectionCatalog.cs:39、CollectionBenefits.cs:245-250、CollectionCraftingProtection.cs:15-40）。'
---
