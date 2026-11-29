---
item_id: 'pcrepair.component_fan_t4_broken'
mod: 'pcexpansion'
usage:
  - type: 'limit'
    text: '不能装机；T4 风扇本来是配 T4/T5 整机的，坏件会让整机停在内部坏件，不能拿它凑 T4 配置。'
    source: '据 MachineAssessment.cs:20-30、zh.csv:318'
  - type: 'process'
    text: '拆成机体 + T4 转子，预算按完好价 272 C 还原；两件可能坏一件或两件，取决于拆解种子落在 25%、50%、75% 哪一档。'
    source: '据 ComponentAssemblyAdapter.cs:254-269、ComponentAssembly.cs:193-201、ComponentAssembly.cs:216-335'
  - type: 'process'
    text: 'T4 转子修复要线缆 ×9，按 16 C 一根约 144 C，比一只 T1 风扇整价 50 C 还贵；机体仍只要 3D打印耗材 ×1，修好转子才是大头。'
    source: '据 PartProcessing.cs:92-106、ProductionCatalog.cs:18'
  - type: 'sell'
    text: '直接卖 54 C（完好价 20%）；破损 T4 转子 50 C、机体 4 C；T4 不挂高端配件加价，修好重装后仍是普通 272 C 件。'
    source: '据 ComponentCatalog.cs:141-166、ComponentAssembly.cs:28-35、ProductionCatalog.cs:242'
sources:
  - source: '破损机箱（盲盒）拆卸'
    detail: 'T4 及以上的物资箱才容易开出 T4 风扇，掉出破损件时先算修复料：9 根线缆的成本已经高于一只低档整扇（据 CaseContents.cs:5-9、CaseUnboxing.cs:81-97、CrateLootPlanner.cs:318-329）。'
    probability: '每格 65% 出件，出件中 40% 为破损'
  - source: '带伤子件组装'
    detail: '拿带伤的 T4 转子加通用机体组装，成品按破损件出；转子的完好价占整件九成以上，带伤后整件价掉得最明显（据 ComponentAssembly.cs:338-378、ProductionCatalog.cs:111、ProductionCatalog.cs:242）。'
related:
  - 'pcrepair.component_fan_t4'
  - 'pcrepair.fan_body_broken'
  - 'pcrepair.fan_rotor_t4_broken'
  - 'pcrepair.component_fan_t3_broken'
notes: '价值 54 C、占 2×2；按完好价 272 C 的 20% 四舍五入（54.4 舍到 54）；转子占整件 252 C，机体只占 20 C，修复优先级很清楚（据 ComponentCatalog.cs:141-149、ProductionCatalog.cs:111、ProductionCatalog.cs:242）。'
---
