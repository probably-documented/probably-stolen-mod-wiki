---
item_id: 'pcrepair.component_cooler_t1_broken'
mod: 'pcexpansion'
usage:
  - type: 'process'
    text: '在配件工作台拆开，按标准配置生成散热器通用机体、T1 导热模组与标准型散热器风扇；破损整件拆出的子件会按 25%、50% 或 75% 的比例被判损，所以拆完通常还要再修一轮。'
    source: '据 ComponentAssembly.cs:193-335、ComponentRecipes.cs:196-201、PartProcessing.cs:66-73'
  - type: 'process'
    text: '拆出的 T1 导热模组用金属螺丝 ×2、通用机体用金属螺丝 ×1、标准风扇用 3D打印耗材 ×1 就能修回完好；子件齐了重新装配可得到完好整件。'
    source: '据 PartProcessing.cs:98-118、ComponentAssembly.cs:376-378'
  - type: 'sell'
    text: '送回收：破损整件符合回收条件，预算按破损价 20 C 乘回收比例（默认 50%）折算成材料，只出整份、余值不返还。'
    source: '据 ComponentCatalog.cs:141-149、Recycling.cs:13-31、Recycling.cs:56-64'
  - type: 'limit'
    text: '不能直接装机：配置里只要有一件破损，整机检测就先判内部坏件，既不进入后续档位与缺件判定，也不能上架。'
    source: '据 MachineAssessment.cs:20-30、zh.csv:318-320'
sources:
  - source: '破损机箱（盲盒）拆卸'
    detail: '破损机箱的散热器槽可能直接掉出破损整件；同槽位也可能什么都不出，想凑齐一件通常要拆多只箱子（据 CaseContents.cs:5-9、CrateLootPlanner.cs:87-100、CrateLootPlanner.cs:314-316）。'
    probability: '每格 65% 出件，出件中 40% 为破损'
related:
  - 'pcrepair.component_cooler_t1'
  - 'pcrepair.cooler_thermal_t1_broken'
  - 'pcrepair.cooler_fan_standard_broken'
  - 'pcrepair.cooler_body_broken'
  - 'pcrepair.batch_service_tool'
notes: '价值 20 C、占 2×2；破损件按原值 100 C 的 20% 四舍五入定价，最低 1 C；不能直接装机（据 ComponentCatalog.cs:141-149、ComponentCatalog.cs:97、ComponentAssembly.cs:376-378）。'
---
