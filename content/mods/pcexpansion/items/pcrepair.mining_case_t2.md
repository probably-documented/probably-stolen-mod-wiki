---
item_id: 'pcrepair.mining_case_t2'
mod: 'pcexpansion'
usage:
  - type: 'use'
    text: '上机架当双卡矿机：占 1 个机位、给 2 个显卡位，两张完好显卡各按自己的显存判门槛、算力相加；箱里只认完整显卡，坏卡能装但不产币也不计该卡电费。机箱档位不限制显卡档位，插两张 T5 卡是 45 W 箱体加 380 W 显卡。'
    source: '据 ServerRoomMachineCatalog.cs:65-69、ServerRoomRackRules.cs:151-176、ServerRoomMiningModel.cs:100-108、zh.csv:1081'
  - type: 'limit'
    text: '要先扩 1 段才能拿到：可上架和可预订的最高档 = 已完成扩建段数 +1，T2 需要供电与散热各买过 1 次；此时机位总数 2 个，塞满就得考虑 T3 的 3 个显卡位。'
    source: '据 ServerRoomState.cs:409-446、ServerRoomRackRules.cs:117-130、ServerOrdersRuntime.cs:396-416'
  - type: 'use'
    text: '满载一晚：箱体 18 W 只在真能跑时计入，配 2 张同档完好 T2 卡共 148 W，电费约 7 C／夜（40 C per kW × 1.15 冷却费，整笔向上取整）；没有合格卡或维护归零就停机。'
    source: '据 ServerRoomMiningModel.cs:230-238、ServerRoomMiningModel.cs:292-299、zh.csv:375'
  - type: 'sell'
    text: '只能卖给洛夕：按箱体 225 C + 两张卡的实际价值整机回收；箱体或任一内部件破损就不收，装拆配件要先停机，换卡不重置维护。'
    source: '据 AssemblerTrading.cs:140-186、ServerRoomMachine.cs:256-270、zh.csv:1075'
sources:
  - source: '洛夕硬件预订'
    detail: '机房完成 1 段扩建后，预订目录里才出现 T2 机箱；次日送到柜台按 225 C 报价付款，与其他订单共享 3 个（剧情完成后 5 个）未购名额（据 ServerOrderCatalog.cs:86-97、ServerOrderRules.cs:211-243、ServerOrdersRuntime.cs:396-416、zh.csv:797）。'
related:
  - 'pcrepair.mining_case_t1'
  - 'pcrepair.mining_case_t3'
  - 'pcrepair.component_gpu_t2'
  - 'pcrepair.component_gpu_t2_broken'
  - 'pcrepair.server_case_t2'
  - 'pcrepair.server_handbook'
notes: '基价 225 C、占 5×3；MACHINE／PCREPAIR_COMPUTER_SUPPLIES，挂 PCEXPANSION_MINING_BODY；1 个机位、2 个显卡位、箱体 18 W，每显卡位 112.5 C（T1 80 C、T3 180 C）；不能装 CPU 或内存条。阵列协处理卡也占一个显卡位，双卡箱插一张就只剩一个位置跑卡（据 ServerRoomMachineCatalog.cs:65-69、HardwareItemDefinitions.cs:187-224、ServerRoomMiningModel.cs:100-108、zh.csv:1073-1074）。'
---
