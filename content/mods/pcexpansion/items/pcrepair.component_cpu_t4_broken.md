---
item_id: 'pcrepair.component_cpu_t4_broken'
mod: 'pcexpansion'
usage:
  - type: 'process'
    text: '旧件回收：按 196 C 的 50% 得 98 C 预算，一批只选一种材料，2 份电子零件 66 C、1 份金属锭 50 C、3 份线缆 48 C 都能换；3 份电子零件的 99 C 差 1 C 换不到。'
    source: '据 ItemSnapshotFacts.cs:355-372、BatchRecyclingAdapter.cs:150-156、Recycling.cs:47-70'
  - type: 'learn'
    text: '当扫描样品研究 T4 封装图纸，破损样品要求扫描仪品质加成不低于 56，研究费 250 C、150 工作量；研究完样品退回储存箱。'
    source: '据 ProductionRecipe.cs:58-78、ProductionRuntime.cs:614-644'
  - type: 'limit'
    text: 'CPU 没有子件配方，拆不出零件；也没有维修配方，批量拆修机的维修只收机体与有配方的子件，破损 CPU 只能回收或扫描。'
    source: '据 ComponentRecipes.cs:167-201、BatchServiceConversion.cs:164-180'
  - type: 'limit'
    text: '装进整机会让检测判内部坏件，服务器安装直接拒收；手机装机佬只收完好件，破损的 T4 直接不在收购名单里。'
    source: '据 MachineAssessment.cs:27-29、ServerRoomRackRules.cs:225-241、AssemblerCommerceRules.cs:77-89'
sources:
  - source: '破损机箱（盲盒）'
    detail: '破损 T4 CPU 不在拾荒表（只到 T2）、下层装机佬货单（排除 CPU）和电脑零件小偷货单（排除破损 CPU）里，唯一来源就是物资箱 CPU 槽的破损出货（据 CaseContents.cs:5-13、CrateLootPlanner.cs:335-346、NpcSupplyPlan.cs:64-95）。'
    probability: '每格 65% 出件，出件中 40% 为破损'
related:
  - 'pcrepair.component_cpu_t4'
  - 'pcrepair.component_cpu_t3_broken'
  - 'pcrepair.component_cpu_t5_broken'
  - 'pcrepair.computer_case_t4_broken'
  - 'pcrepair.component_scanner'
notes: '价值 196 C（980 C 的 20%）、占 2×2；PCREPAIR_BROKEN。50% 回收预算 98 C 按单批一种材料结算，3 份电子零件的 99 C 差 1 C，常见选择是 2 份电子零件 66 C 或 1 份金属锭 50 C（据 ComponentCatalog.cs:141-149、ProductionCatalog.cs:17、Recycling.cs:60-70）。'
---
