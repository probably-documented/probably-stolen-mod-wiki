---
item_id: 'pcrepair.component_cooler_t4_broken'
mod: 'pcexpansion'
usage:
  - type: 'process'
    text: '在配件工作台拆开，按标准配置生成通用机体、T4 导热模组与加强型散热器风扇；破损整件拆出的子件按 25%、50% 或 75% 判损，冷排与软管接口的损伤会留到子件上。'
    source: '据 ComponentAssembly.cs:193-335、ComponentRecipes.cs:196-201、PartProcessing.cs:66-73'
  - type: 'process'
    text: '子件修复：T4 导热模组要金属螺丝 ×19，通用机体要金属螺丝 ×1，加强型风扇要 3D打印耗材 ×1；修齐后重装可得到完好 T4 水冷。'
    source: '据 PartProcessing.cs:98-118、ComponentAssembly.cs:376-378'
  - type: 'sell'
    text: '送回收：按破损价 109 C 乘回收比例折成材料，回收默认 50%；一份材料都换不到时才会进入报废判断。'
    source: '据 ComponentCatalog.cs:141-149、Recycling.cs:13-31、Recycling.cs:56-64'
  - type: 'limit'
    text: '不能直接装机：破损件让整机停在内部坏件判定，不能通过检测；想回收也不能和整机混在一批里。'
    source: '据 MachineAssessment.cs:20-30、Recycling.cs:13-24'
sources:
  - source: '破损机箱（盲盒）拆卸'
    detail: '从破损机箱散热器槽掉落的整件破损 T4 水冷；同格也可能空手，凑齐修复材料往往比箱子本身更花时间（据 CaseContents.cs:5-9、CrateLootPlanner.cs:87-100、CrateLootPlanner.cs:314-316）。'
    probability: '每格 65% 出件，出件中 40% 为破损'
related:
  - 'pcrepair.component_cooler_t4'
  - 'pcrepair.cooler_thermal_t4_broken'
  - 'pcrepair.cooler_fan_enhanced_broken'
  - 'pcrepair.cooler_body_broken'
  - 'pcrepair.batch_service_tool'
notes: '价值 109 C、占 2×2；按完好件 544 C 的 20% 四舍五入定价，最低 1 C；不能直接装机（据 ComponentCatalog.cs:141-149、ComponentCatalog.cs:97、ComponentAssembly.cs:376-378）。'
---
