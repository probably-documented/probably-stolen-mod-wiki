---
item_id: 'pcrepair.component_fan_t3_broken'
mod: 'pcexpansion'
usage:
  - type: 'limit'
    text: '不能装机；T3 机箱虽然有两个风扇位，坏件本身进不了整机配置，检测仍会停在内部坏件。'
    source: '据 MachineLayout.cs:178-198、MachineAssessment.cs:20-30'
  - type: 'process'
    text: '拆成机体 + T3 转子；种子落在 75% 那档时两件都会带伤，25% 或 50% 只坏一件，拆完先看哪件要修。'
    source: '据 ComponentAssembly.cs:216-335、ComponentAssembly.cs:338-378'
  - type: 'process'
    text: 'T3 转子修复要线缆 ×6，是 T1 的六倍；机体只要 3D打印耗材 ×1，修好后重装回完好 T3，价值回到 183 C。'
    source: '据 PartProcessing.cs:92-106、ComponentAssemblyAdapter.cs:254-269'
  - type: 'sell'
    text: '直接卖 37 C（完好价 20%）；破损 T3 转子 33 C、破损机体 4 C，线缆按供货单价 16 C 一根算，修转子约合 96 C 的材料。'
    source: '据 ComponentCatalog.cs:141-149、ProductionCatalog.cs:18、ProductionCatalog.cs:239'
sources:
  - source: '破损机箱（盲盒）拆卸'
    detail: 'T3 物资箱的风扇槽会按档位分布掉件，T3 件概率最高；掉出的破损件不能直接装机，只能拆件处理（据 CaseContents.cs:5-9、CaseUnboxing.cs:81-97、CrateLootPlanner.cs:314-365）。'
    probability: '每格 65% 出件，出件中 40% 为破损'
  - source: '带伤子件组装'
    detail: '用带伤的 T3 转子加上通用机体组装，成品按破损件出；想省一次拆解，也可以直接把转子修好再装（据 ComponentAssembly.cs:338-378、ComponentItemDefinitions.cs:403-410）。'
related:
  - 'pcrepair.component_fan_t3'
  - 'pcrepair.fan_body_broken'
  - 'pcrepair.fan_rotor_t3_broken'
  - 'pcrepair.component_fan_t2_broken'
notes: '价值 37 C、占 2×2；按完好价 183 C 的 20% 四舍五入（36.6 进 37）；T3 转子修复料 6 根线缆是风扇件里第一档明显变贵的（据 ComponentCatalog.cs:141-149、PartProcessing.cs:103-106）。'
---
