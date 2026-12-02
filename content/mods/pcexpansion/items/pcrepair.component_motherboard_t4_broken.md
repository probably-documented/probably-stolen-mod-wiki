---
item_id: 'pcrepair.component_motherboard_t4_broken'
mod: 'pcexpansion'
usage:
  - type: 'process'
    text: '送批量回收：131 C 按 50% 得 66 C 预算，一批只选一种材料，2 份通用电子正好 66 C、4 份线缆 64 C、5 份打印耗材 60 C、6 份废金属 60 C；75% 的 99 C 可以换 3 份通用电子。'
    source: '据 Recycling.cs:16-31、Recycling.cs:42-70'
  - type: 'limit'
    text: '修不了：T4/T5 主板不在本体维修白名单，本体维修只到 T3，高档空机箱那套收藏解锁也不适用于主板；修不回来，只能按坏件处理。'
    source: '据 MachineRepair.cs:63-79、zh.csv:1918'
  - type: 'limit'
    text: '当不了扫描样品：主板本来就没有扫描资格，破损板更不能拿去研究图纸，T4 图纸只能花 980 C 到蓝图站买。'
    source: '据 ProductionRecipe.cs:46-56、ProductionRecipe.cs:58、ProductionSupplyRuntime.cs:291-315'
  - type: 'limit'
    text: '不能装机：体破会让整机检测直接判本体损坏；下层装机佬与上城区电脑收购商都不收破损件。要先拆空板上的配件才能进回收台，回收对象只认已拆空的坏裸板。'
    source: '据 MachineAssessment.cs:23-26、AssemblerTrading.cs:53-59、UpperBuyerTrading.cs:118-125、zh.csv:1737'
sources:
  - source: '物资箱拆卸'
    detail: '破损 T4 板只在物资箱主板槽出现：T4 箱 45%、T5 箱 43%、T3 箱 1% 的出件档位是 T4，其中 40% 判破损；配件小偷的货单明确排除破损主板，所以没有第二条来路（据 CaseContents.cs:5-9、CrateLootPlanner.cs:314-332、CrateLootPlanner.cs:350-364、NpcSupplyPlan.cs:72）。'
    probability: '每格 65% 出件，出件中 40% 为破损'
related:
  - 'pcrepair.component_motherboard_t4'
  - 'pcrepair.component_motherboard_t3_broken'
  - 'pcrepair.component_motherboard_t5_broken'
  - 'pcrepair.computer_case_t4_broken'
  - 'pcrepair.batch_service_tool'
notes: '价值 131 C（653 的 20% 取整）、占 4×4；回收预算 50% 为 66 C、75% 为 99 C、100% 为 131 C，余值不退（据 ComponentCatalog.cs:141-149、Recycling.cs:42-55、MachineRepair.cs:63-79）。'
---
