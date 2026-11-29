---
item_id: 'pcrepair.component_cooler_t3_broken'
mod: 'pcexpansion'
usage:
  - type: 'process'
    text: '在配件工作台拆开，按标准配置生成通用机体、T3 导热模组与标准型散热器风扇；破损整件拆出的子件随机按 25%、50% 或 75% 判损，铜管与鳍片的损坏最容易落在导热模组上。'
    source: '据 ComponentAssembly.cs:193-335、ComponentRecipes.cs:196-201、PartProcessing.cs:66-73'
  - type: 'process'
    text: '修复子件：T3 导热模组要金属螺丝 ×12；通用机体要金属螺丝 ×1；标准风扇要 3D打印耗材 ×1 加线缆 ×1。三件都修好后重新装配即恢复完好件。'
    source: '据 PartProcessing.cs:98-118、ComponentAssembly.cs:376-378'
  - type: 'sell'
    text: '送回收：按 73 C 的破损价乘回收比例折成材料，默认 50%，换到的是整份材料，零头不折现。'
    source: '据 ComponentCatalog.cs:141-149、Recycling.cs:13-31、Recycling.cs:56-64'
  - type: 'limit'
    text: '不能直接装机：整机检测先查坏件，破损散热器会让配置停在内部坏件，无法继续走缺件与档位判定。'
    source: '据 MachineAssessment.cs:20-30、zh.csv:318-320'
sources:
  - source: '破损机箱（盲盒）拆卸'
    detail: '破损机箱散热器槽的掉落物，可能是整件破损的 T3 双塔；拆箱时也可能空出这一格（据 CaseContents.cs:5-9、CrateLootPlanner.cs:87-100、CrateLootPlanner.cs:314-316）。'
    probability: '每格 65% 出件，出件中 40% 为破损'
related:
  - 'pcrepair.component_cooler_t3'
  - 'pcrepair.cooler_thermal_t3_broken'
  - 'pcrepair.cooler_fan_standard_broken'
  - 'pcrepair.cooler_body_broken'
  - 'pcrepair.batch_service_tool'
notes: '价值 73 C、占 2×2；按完好件 367 C 的 20% 四舍五入定价，最低 1 C；不能直接装机（据 ComponentCatalog.cs:141-149、ComponentCatalog.cs:97、ComponentAssembly.cs:376-378）。'
---
