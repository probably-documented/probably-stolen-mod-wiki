---
item_id: 'pcrepair.component_cooler_t2_broken'
mod: 'pcexpansion'
usage:
  - type: 'process'
    text: '在配件工作台拆开，按标准配置得到通用机体、T2 导热模组与标准型散热器风扇；破损整件拆出的子件按 25%、50% 或 75% 判损，拆完不一定三件都能救。'
    source: '据 ComponentAssembly.cs:193-335、ComponentRecipes.cs:196-201、PartProcessing.cs:66-73'
  - type: 'process'
    text: '子件修复配方：T2 导热模组要金属螺丝 ×5，通用机体要金属螺丝 ×1，标准风扇要 3D打印耗材 ×1；修好后重新装配就是完好 T2 散热器。'
    source: '据 PartProcessing.cs:98-118、ComponentAssembly.cs:376-378'
  - type: 'sell'
    text: '送回收：破损价 38 C 乘默认 50% 的回收比例折成材料，单批只出整份，凑不出半份的部分留在预算里。'
    source: '据 ComponentCatalog.cs:141-149、Recycling.cs:13-31、Recycling.cs:56-64'
  - type: 'limit'
    text: '带破损散热器的整机在检测第一步就判内部坏件，后面的缺件、档位与内存判定都不会继续，无法通过检测上架。'
    source: '据 MachineAssessment.cs:20-30、zh.csv:318-320'
sources:
  - source: '破损机箱（盲盒）拆卸'
    detail: '从破损机箱的散热器槽掉落，可能是整件破损的 T2 双塔；同槽位也可能空手，实际要看箱子的档位与运气（据 CaseContents.cs:5-9、CrateLootPlanner.cs:87-100、CrateLootPlanner.cs:314-316）。'
    probability: '每格 65% 出件，出件中 40% 为破损'
related:
  - 'pcrepair.component_cooler_t2'
  - 'pcrepair.cooler_thermal_t2_broken'
  - 'pcrepair.cooler_fan_standard_broken'
  - 'pcrepair.cooler_body_broken'
  - 'pcrepair.batch_service_tool'
notes: '价值 38 C、占 2×2；按完好件 189 C 的 20% 四舍五入定价，最低 1 C；不能直接装机（据 ComponentCatalog.cs:141-149、ComponentCatalog.cs:97、ComponentAssembly.cs:376-378）。'
---
