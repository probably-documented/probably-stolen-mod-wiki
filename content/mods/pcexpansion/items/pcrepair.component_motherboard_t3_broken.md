---
item_id: 'pcrepair.component_motherboard_t3_broken'
mod: 'pcexpansion'
usage:
  - type: 'process'
    text: '材料维修修本体：拆空内部件、打开上锁物资箱后放上主槽；T3 配方是通用电子 ×1、线缆 ×1、螺丝 ×1，维修零工费，修完回到完好 T3 板。'
    source: '据 MachineRepair.cs:9-61、MachineRepair.cs:81-105、MachineRepairAdapter.cs:192-203、zh.csv:1923'
  - type: 'process'
    text: '批量拆修机的维修模式同样收它：裸板、未上锁即可，三种材料各 1 份；T1–T3 主板都在可修范围内，T4 起就要另想办法。'
    source: '据 BatchServiceConversion.cs:164-180、MachineRepair.cs:63-79'
  - type: 'limit'
    text: '回收面板与报废都不收 T1–T3 坏板：批量回收对整件只收坏 CPU、T4/T5 已拆空的坏板和机箱；想走部件处理面板又会被要求先拆成子件，而主板没有子件。'
    source: '据 Recycling.cs:16-31、ItemSnapshotFacts.cs:355-372、PartProcessing.cs:35-42、zh.csv:1737'
  - type: 'limit'
    text: '不能装机也不能卖给收购商：体破直接判 BodyBroken，缺件与档位检查都不会走到；下层装机佬与上城区电脑收购商都拒收破损件。'
    source: '据 MachineAssessment.cs:23-26、AssemblerTrading.cs:53-59、UpperBuyerTrading.cs:118-125'
sources:
  - source: '物资箱拆卸'
    detail: '只在物资箱主板槽出现：T3 箱 45%、T4 箱 34%、T5 箱 45%、T2 箱 1% 的出件档位是 T3，其中 40% 判破损；电脑材料卖家不带破损件，配件小偷排除破损主板（据 CaseContents.cs:5-9、CrateLootPlanner.cs:314-332、CrateLootPlanner.cs:350-364、NpcSupplyPlan.cs:72）。'
    probability: '每格 65% 出件，出件中 40% 为破损'
related:
  - 'pcrepair.component_motherboard_t3'
  - 'pcrepair.component_motherboard_t2_broken'
  - 'pcrepair.component_motherboard_t4_broken'
  - 'pcrepair.computer_case_t3_broken'
  - 'pcrepair.batch_service_tool'
notes: '价值 88 C（440 的 20%）、占 4×4；维修耗电子、线缆、螺丝各 1 份，修后价值回到 440 C；T4 起主板不再接受本体维修（据 ComponentCatalog.cs:141-149、MachineRepair.cs:63-79、zh.csv:1918）。'
---
