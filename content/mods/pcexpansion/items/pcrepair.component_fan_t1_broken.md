---
item_id: 'pcrepair.component_fan_t1_broken'
mod: 'pcexpansion'
usage:
  - type: 'limit'
    text: '不能装机：整机检测先看坏件，风扇坏一件整机就停在内部坏件，后面的缺件、档位与内存判定都不会继续。'
    source: '据 MachineAssessment.cs:20-30、zh.csv:318'
  - type: 'limit'
    text: '整件不能材料维修，也不能整件回收或报废：六类带子件的整件都要先拆；整件直接回收只留给坏 CPU 与拆空的 T4/T5 裸主板、机箱。'
    source: '据 PartProcessing.cs:35-42、Recycling.cs:16-31、ItemSnapshotFacts.cs:355-372、zh.csv:1737、zh.csv:1753'
  - type: 'process'
    text: '拆成机体 + T1 转子，拆解预算按完好价 50 C 分，再按 25%、50% 或 75% 的比例给子件打破损；T1 转子修复要线缆 ×1，机体要 3D打印耗材 ×1，修齐后重装回到完好 T1。'
    source: '据 ComponentAssembly.cs:193-201、ComponentAssembly.cs:216-335、PartProcessing.cs:92-106、ComponentAssemblyAdapter.cs:254-269'
  - type: 'sell'
    text: '直接卖 10 C（完好价 20%）；拆开后按子件实价重算，两件都带伤时还是 10 C（机体 4 + 转子 6），修好一件就回升，修齐回到 50 C。'
    source: '据 ComponentCatalog.cs:141-149、ComponentAssembly.cs:28-35、ProductionCatalog.cs:111、ProductionCatalog.cs:237'
sources:
  - source: '破损机箱（盲盒）拆卸'
    detail: '破损机箱的风扇槽可能直接掉出破损 T1 风扇；同槽也可能空手，想凑一件往往要拆多只箱子（据 CaseContents.cs:5-9、CaseUnboxing.cs:81-97、CrateLootPlanner.cs:314-329）。'
    probability: '每格 65% 出件，出件中 40% 为破损'
  - source: '带伤子件组装'
    detail: '拿带伤的 T1 转子和机体在配件工作台组装，成品按破损件出；自制破损风扇走的就是这条路（据 ComponentAssembly.cs:338-378、ComponentItemDefinitions.cs:403-410）。'
related:
  - 'pcrepair.component_fan_t1'
  - 'pcrepair.fan_body_broken'
  - 'pcrepair.fan_rotor_t1_broken'
  - 'pcrepair.batch_service_tool'
notes: '价值 10 C、占 2×2；按完好价 50 C 的 20% 四舍五入；拆解预算按生成时记下的完好价还原，所以拆出的子件不会只剩两成；不能直接装机（据 ComponentCatalog.cs:141-149、ComponentItemDefinitions.cs:20-25、ComponentAssembly.cs:193-201）。'
---
