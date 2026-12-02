---
item_id: 'pcrepair.component_cpu_t3_broken'
mod: 'pcexpansion'
usage:
  - type: 'process'
    text: '旧件回收：按 132 C 的 50% 得 66 C 预算，正好换 2 份电子零件 33 C；也可以换成 4 份线缆、4 份金属螺丝或 6 份废金属，余下的零头不退。'
    source: '据 ItemSnapshotFacts.cs:355-372、BatchRecyclingAdapter.cs:150-156、Recycling.cs:47-70'
  - type: 'learn'
    text: '当扫描样品研究 T3 封装图纸，破损样品要求扫描仪品质加成不低于 40，研究费 163 C、110 工作量；样品研究完退回储存箱，不会消耗掉。'
    source: '据 ProductionRecipe.cs:58-78、ProductionRuntime.cs:614-644'
  - type: 'limit'
    text: '整颗 CPU 拆不出子件，也没有维修配方；批量拆修机维修只收机体与有配方的子件，破损 CPU 不在名单里。'
    source: '据 ComponentRecipes.cs:167-201、BatchServiceConversion.cs:164-180'
  - type: 'limit'
    text: '装机后检测判内部坏件，服务器安装直接拒绝；装机佬的散件收购只认完好件，这件只能回收或当研究样品。'
    source: '据 MachineAssessment.cs:27-29、ServerRoomRackRules.cs:225-241、AssemblerCommerceRules.cs:77-89'
sources:
  - source: '破损机箱（盲盒）'
    detail: 'T3 不在拾荒的破损件表里（那里只到 T2），也不在下层装机佬与电脑零件小偷的破损货单里，破损 T3 CPU 只能从物资箱的 CPU 槽开出来（据 CaseContents.cs:5-13、ScavengingIntegration.cs:219-232、NpcSupplyPlan.cs:64-95）。'
    probability: '每格 65% 出件，出件中 40% 为破损'
related:
  - 'pcrepair.component_cpu_t3'
  - 'pcrepair.component_cpu_t2_broken'
  - 'pcrepair.component_cpu_t4_broken'
  - 'pcrepair.computer_case_t3_broken'
  - 'pcrepair.component_scanner'
notes: '价值 132 C（660 C 的 20%）、占 2×2；PCREPAIR_BROKEN。50% 回收预算 66 C 恰为 2 份电子零件，是几档破损 CPU 里少数能直接换电子零件的档位（据 ComponentCatalog.cs:141-149、ProductionCatalog.cs:17、Recycling.cs:60-70）。'
---
