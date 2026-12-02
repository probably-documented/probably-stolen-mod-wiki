---
item_id: 'pcrepair.component_fan_t2_broken'
mod: 'pcexpansion'
usage:
  - type: 'limit'
    text: '不能装机；T2 机箱只有一个风扇位，坏掉就没有第二槽可绕开，整机检测直接判内部坏件。'
    source: '据 MachineLayout.cs:178-198、MachineAssessment.cs:20-30'
  - type: 'process'
    text: '先拆：机体 + T2 转子可能只坏一件，也可能两件都坏；T2 转子修复要线缆 ×1，机体要 3D打印耗材 ×1，两样都不贵。'
    source: '据 ComponentAssembly.cs:216-335、PartProcessing.cs:92-106'
  - type: 'process'
    text: '拆解预算按完好价 94 C 还原，子件分配后再按破损打折；修齐两件重装能得到完好 T2，档位仍由转子决定。'
    source: '据 ComponentAssemblyAdapter.cs:254-269、ComponentAssembly.cs:122-141、ComponentAssembly.cs:338-378'
  - type: 'sell'
    text: '直接卖 19 C（完好价 20%）；破损机体 4 C、破损 T2 转子 15 C，两件都带伤正好凑回 19 C，价值要等修好才回来。'
    source: '据 ComponentCatalog.cs:141-149、ComponentAssembly.cs:28-35、ProductionCatalog.cs:111、ProductionCatalog.cs:238'
sources:
  - source: '破损机箱（盲盒）拆卸'
    detail: 'T2 箱的风扇槽可能掉破损 T2 件，箱档决定档位分布，相邻档也会混进来；拆出后先看哪一件带伤（据 CaseContents.cs:5-9、CaseUnboxing.cs:81-97、CrateLootPlanner.cs:314-365）。'
    probability: '每格 65% 出件，出件中 40% 为破损'
  - source: '带伤子件组装'
    detail: '用带伤的机体或 T2 转子组装，成品就按破损件出；采购单不收破损状态，这类成品只能自用或修（据 ComponentAssembly.cs:338-378、zh.csv:669）。'
related:
  - 'pcrepair.component_fan_t2'
  - 'pcrepair.fan_body_broken'
  - 'pcrepair.fan_rotor_t2_broken'
  - 'pcrepair.component_fan_t1_broken'
notes: '价值 19 C、占 2×2；按完好价 94 C 的 20% 四舍五入（18.8 进 19）；不能直接装机，整件要先拆再修（据 ComponentCatalog.cs:141-149、PartProcessing.cs:35-42）。'
---
