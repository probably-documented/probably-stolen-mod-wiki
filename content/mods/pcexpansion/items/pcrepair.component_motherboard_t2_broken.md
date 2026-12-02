---
item_id: 'pcrepair.component_motherboard_t2_broken'
mod: 'pcexpansion'
usage:
  - type: 'process'
    text: '材料维修修本体：先拆空板上的内部件、打开上锁物资箱，再放上主槽；T2 配方是通用电子 ×1、线缆 ×1，维修零工费，修完回到完好 T2 板，身份与主槽位置保留。'
    source: '据 MachineRepair.cs:9-61、MachineRepair.cs:63-105、MachineRepairAdapter.cs:192-203、zh.csv:1923'
  - type: 'process'
    text: '批量拆修机同样能修：维修模式只收本体，裸板且未上锁即可，材料按 T2 配方各 1 份，修好直接回储存箱。'
    source: '据 BatchServiceConversion.cs:164-180、MachineRepair.cs:81-105'
  - type: 'limit'
    text: '不能回收也不能报废：批量回收对整件只收坏 CPU、T4/T5 已拆空的坏板和机箱，T1–T3 坏板不在名单里；部件处理面板又要求先把整件拆成子件，而主板没有子件。'
    source: '据 Recycling.cs:16-31、ItemSnapshotFacts.cs:355-372、PartProcessing.cs:35-42、zh.csv:1737'
  - type: 'limit'
    text: '装不了也不能卖：体破的板会让整机检测停在 BodyBroken，配件插上去也白搭；下层装机佬与上城区电脑收购商都不收破损件。'
    source: '据 MachineAssessment.cs:23-26、AssemblerTrading.cs:53-59、UpperBuyerTrading.cs:118-125'
sources:
  - source: '物资箱拆卸'
    detail: '只在物资箱主板槽出现：T2 箱 45%、T3 箱 34%、T4 箱 20%、T1 箱 1% 的出件档位是 T2，其中 40% 判破损；电脑材料卖家不供破损件，配件小偷的货单排除破损主板（据 CaseContents.cs:5-9、CrateLootPlanner.cs:314-332、CrateLootPlanner.cs:350-364、NpcSupplyPlan.cs:72）。'
    probability: '每格 65% 出件，出件中 40% 为破损'
related:
  - 'pcrepair.component_motherboard_t2'
  - 'pcrepair.component_motherboard_t1_broken'
  - 'pcrepair.component_motherboard_t3_broken'
  - 'pcrepair.computer_case_t2_broken'
  - 'pcrepair.batch_service_tool'
notes: '价值 45 C（227 的 20% 取整）、占 4×4；维修只耗通用电子与线缆各 1 份，修后价值回到 227 C，不改变档位（据 ComponentCatalog.cs:141-149、MachineRepair.cs:104、MachineRepairAdapter.cs:200-202）。'
---
