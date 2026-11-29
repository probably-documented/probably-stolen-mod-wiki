---
item_id: 'pcrepair.mining_case_t4'
mod: 'pcexpansion'
usage:
  - type: 'use'
    text: '上机架当四卡矿机：占 1 个机位、给 4 个显卡位，四张完好显卡各按自己的显存判门槛、算力相加；显卡位也能插阵列协处理卡，每张让同机合格显卡总算力再 +25%，但会占掉一个位置。'
    source: '据 ServerRoomMachineCatalog.cs:65-69、ServerRoomRackRules.cs:151-176、ServerRoomMiningModel.cs:100-108、zh.csv:1073-1074'
  - type: 'limit'
    text: '要扩满 3 段：最高可上架／可预订档位 = 已完成扩建段数 +1，T4 需要供电和散热各买过 3 次，此时机位总数 6 个；想上 T5 的 6 个显卡位还得再扩 1 段。'
    source: '据 ServerRoomState.cs:409-446、ServerRoomRackRules.cs:117-130、ServerOrdersRuntime.cs:396-416'
  - type: 'use'
    text: '满载一晚：箱体 32 W 只在真能跑时计入，配 4 张同档完好 T4 卡共 572 W，电费约 27 C／夜（40 C per kW × 1.15 冷却费，整笔向上取整）；没有合格卡或维护归零就停机。'
    source: '据 ServerRoomMiningModel.cs:230-238、ServerRoomMiningModel.cs:292-299、zh.csv:375'
  - type: 'sell'
    text: '只能卖给洛夕：按箱体 1000 C + 四张卡的实际价值整机回收；箱体或任一内部件破损就不收，装拆配件要先停机，换卡不重置维护。'
    source: '据 AssemblerTrading.cs:140-186、ServerRoomMachine.cs:256-270、zh.csv:1075'
sources:
  - source: '洛夕硬件预订'
    detail: '机房完成 3 段扩建后预订目录里才有 T4 机箱；次日送到柜台按 1000 C 报价付款，与其他订单共享 3 个（剧情完成后 5 个）未购名额（据 ServerOrderCatalog.cs:86-97、ServerOrderRules.cs:211-243、ServerOrdersRuntime.cs:396-416、zh.csv:797）。'
related:
  - 'pcrepair.mining_case_t3'
  - 'pcrepair.mining_case_t5'
  - 'pcrepair.component_gpu_t4'
  - 'pcrepair.component_gpu_t4_broken'
  - 'pcrepair.server_case_t4'
  - 'pcrepair.array_coprocessor'
notes: '基价 1000 C、占 5×3；MACHINE／PCREPAIR_COMPUTER_SUPPLIES，挂 PCEXPANSION_MINING_BODY；1 个机位、4 个显卡位、箱体 32 W，每显卡位 250 C；四张 T4 卡都装满 16 GB 时矩阵／脉冲满效率（据 ServerRoomMachineCatalog.cs:65-69、HardwareItemDefinitions.cs:187-224、ServerRoomMiningModel.cs:216-227、zh.csv:360）。'
---
