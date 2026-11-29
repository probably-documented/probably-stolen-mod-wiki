---
item_id: 'pcrepair.component_motherboard_t1_broken'
mod: 'pcexpansion'
usage:
  - type: 'process'
    text: '在材料维修里修本体：板子要先拆空内部件、打开上锁物资箱，再放上主槽；T1 配方是通用电子 ×1，维修不收工费，修完恢复成完好 T1 板并保留原身份。'
    source: '据 MachineRepair.cs:9-61、MachineRepair.cs:63-105、MachineRepairAdapter.cs:192-203、zh.csv:1918-1924'
  - type: 'process'
    text: '批量拆修机的维修模式也收主板本体，条件和材料维修一致：裸板、未上锁；T1–T3 主板都能修，材料按档位从通用电子 ×1 加到通用电子、线缆、螺丝各 ×1。'
    source: '据 BatchServiceConversion.cs:164-180、MachineRepair.cs:63-79、MachineRepair.cs:81-105'
  - type: 'limit'
    text: '回收面板与报废都不收 T1–T3 坏板：批量回收对整件只收坏 CPU、T4/T5 已拆空的坏板和机箱，部件处理面板又要求先把整件拆成子件，而主板没有子件配方。材料凑不齐时只能先留着。'
    source: '据 Recycling.cs:16-31、ItemSnapshotFacts.cs:355-372、PartProcessing.cs:35-42、zh.csv:1737'
  - type: 'limit'
    text: '不能装机也不能上架：体破会让整机检测直接判本体损坏，后面的缺件、档位判定都不再执行；下层装机佬与上城区电脑收购商都不收破损件。'
    source: '据 MachineAssessment.cs:23-26、AssemblerTrading.cs:53-59、UpperBuyerTrading.cs:118-125'
sources:
  - source: '物资箱拆卸'
    detail: '破损 T1 板只在物资箱主板槽出现：T1 箱 99%、T2/T3 箱各 20% 的出件档位会落到 T1，其中 40% 判破损；电脑材料卖家只带完好件，配件小偷的货单明确排除破损主板（据 CaseContents.cs:5-9、CrateLootPlanner.cs:314-332、NpcSupplyPlan.cs:72、NpcSupplyPlan.cs:150）。'
    probability: '每格 65% 出件，出件中 40% 为破损'
related:
  - 'pcrepair.component_motherboard_t1'
  - 'pcrepair.component_motherboard_t2_broken'
  - 'pcrepair.computer_case_t1_broken'
  - 'pcrepair.batch_service_tool'
notes: '价值 24 C（120 的 20% 取整，最低 1 C）、占 4×4；本体维修只消耗材料，不改变档位，修后价值回到 120 C（据 ComponentCatalog.cs:141-149、ComponentCatalog.cs:91、MachineRepairAdapter.cs:200-202）。'
---
