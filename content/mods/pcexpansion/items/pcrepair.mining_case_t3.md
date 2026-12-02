---
item_id: 'pcrepair.mining_case_t3'
mod: 'pcexpansion'
usage:
  - type: 'use'
    text: '上机架当三卡矿机：占 1 个机位、给 3 个显卡位，三张完好显卡各按自己的显存判门槛、算力相加；箱里只认完整显卡，坏卡能装但不产币也不计该卡电费，显存也不能三张拼一张用。'
    source: '据 ServerRoomMachineCatalog.cs:65-69、ServerRoomRackRules.cs:151-176、ServerRoomMiningModel.cs:100-108、zh.csv:1081'
  - type: 'limit'
    text: '要扩满 2 段：最高可上架／可预订档位 = 已完成的扩建段数 +1，T3 需要供电和散热各买过 2 次，此时机位总数 4 个；再往上 T4 是 4 个显卡位、T5 是 6 个。'
    source: '据 ServerRoomState.cs:409-446、ServerRoomRackRules.cs:117-130、ServerOrdersRuntime.cs:396-416'
  - type: 'use'
    text: '满载一晚：箱体 25 W 只在真能跑时计入，配 3 张同档完好 T3 卡共 310 W，电费约 15 C／夜（40 C per kW × 1.15 冷却费，整笔向上取整）；没有合格卡或维护归零就停机。'
    source: '据 ServerRoomMiningModel.cs:230-238、ServerRoomMiningModel.cs:292-299、zh.csv:375'
  - type: 'sell'
    text: '只能卖给洛夕：按箱体 540 C + 三张卡的实际价值整机回收；箱体或任一内部件破损就不收，装拆配件要先停机，换卡不重置维护。'
    source: '据 AssemblerTrading.cs:140-186、ServerRoomMachine.cs:256-270、zh.csv:1075'
sources:
  - source: '洛夕硬件预订'
    detail: '机房完成 2 段扩建后预订目录里才有 T3 机箱；次日送到柜台按 540 C 报价付款，与其他订单共享 3 个（剧情完成后 5 个）未购名额（据 ServerOrderCatalog.cs:86-97、ServerOrderRules.cs:211-243、ServerOrdersRuntime.cs:396-416、zh.csv:797）。'
related:
  - 'pcrepair.mining_case_t2'
  - 'pcrepair.mining_case_t4'
  - 'pcrepair.component_gpu_t3'
  - 'pcrepair.component_gpu_t3_broken'
  - 'pcrepair.gpu_memory_8gb'
  - 'pcrepair.server_handbook'
notes: '基价 540 C、占 5×3；MACHINE／PCREPAIR_COMPUTER_SUPPLIES，挂 PCEXPANSION_MINING_BODY；1 个机位、3 个显卡位、箱体 25 W，每显卡位 180 C；装 T3 卡时标准 12 GB 显存在矩阵／脉冲算 87.5%，只有星核币需要 16 GB 起（据 ServerRoomMachineCatalog.cs:65-69、HardwareItemDefinitions.cs:187-224、ServerRoomMiningModel.cs:216-227、zh.csv:360）。'
---
