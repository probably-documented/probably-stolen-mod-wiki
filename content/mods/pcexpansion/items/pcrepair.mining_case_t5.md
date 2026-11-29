---
item_id: 'pcrepair.mining_case_t5'
mod: 'pcexpansion'
usage:
  - type: 'use'
    text: '上机架当满配矿机：占 1 个机位、给 6 个显卡位，是普通矿机箱里最多的；六张完好显卡各按自己的显存判门槛、算力相加，藏品的十卡博士机体不走这张箱子。'
    source: '据 ServerRoomMachineCatalog.cs:58-69、ServerRoomRackRules.cs:151-176、ServerRoomMiningModel.cs:100-108、zh.csv:1077-1081'
  - type: 'limit'
    text: '要扩满 4 段：最高可上架／可预订档位 = 已完成扩建段数 +1，T5 需要供电和散热各买过 4 次，此时机位总数 8 个、供电上限 11000 W；六张同档卡的整机 1185 W 还留得出余量给协处理卡。'
    source: '据 ServerRoomState.cs:409-446、ServerRoomRackRules.cs:117-130、ServerRoomEconomy.cs:212-240、ServerOrdersRuntime.cs:396-416'
  - type: 'use'
    text: '满载一晚：箱体 45 W 只在真能跑时计入，配 6 张同档完好 T5 卡共 1185 W，电费约 55 C／夜（40 C per kW × 1.15 冷却费，整笔向上取整）；没有合格卡或维护归零就停机，空箱不计电。'
    source: '据 ServerRoomMiningModel.cs:230-238、ServerRoomMiningModel.cs:292-299、zh.csv:375'
  - type: 'sell'
    text: '只能卖给洛夕：按箱体 1600 C + 六张卡的实际价值整机回收；箱体或任一内部件破损就不收，装拆配件要先停机，换卡不重置维护。'
    source: '据 AssemblerTrading.cs:140-186、ServerRoomMachine.cs:256-270、zh.csv:1075'
sources:
  - source: '洛夕硬件预订'
    detail: '机房完成 4 段扩建后预订目录里才有 T5 机箱；次日送到柜台按 1600 C 报价付款，与其他订单共享 3 个（剧情完成后 5 个）未购名额（据 ServerOrderCatalog.cs:86-97、ServerOrderRules.cs:211-243、ServerOrdersRuntime.cs:396-416、zh.csv:797）。'
related:
  - 'pcrepair.mining_case_t4'
  - 'pcrepair.component_gpu_t5'
  - 'pcrepair.component_gpu_t5_broken'
  - 'pcrepair.gpu_memory_8gb'
  - 'pcrepair.collection.doctor_machine'
  - 'pcrepair.server_handbook'
notes: '基价 1600 C、占 5×3；MACHINE／PCREPAIR_COMPUTER_SUPPLIES，挂 PCEXPANSION_MINING_BODY；1 个机位、6 个显卡位、箱体 45 W，每显卡位约 266.7 C，是普通机箱里最贵的一档；博士机体与量产型博士矿机也是 10 个显卡位，属于藏品／特殊机体（据 ServerRoomMachineCatalog.cs:58-78、HardwareItemDefinitions.cs:187-224、ServerRoomMiningModel.cs:100-108、zh.csv:1077）。'
---
