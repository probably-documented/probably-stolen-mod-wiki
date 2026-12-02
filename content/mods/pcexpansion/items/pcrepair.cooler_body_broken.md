---
item_id: 'pcrepair.cooler_body_broken'
mod: 'pcexpansion'
usage:
  - type: 'process'
    text: '在配件工作台的维修模式里修：通用机体只吃金属螺丝 ×1，修好后恢复成完好通用机体、价值 30 C；破损机体不能直接拿去组装散热器。'
    source: '据 PartProcessing.cs:61-107、ComponentAssembly.cs:28-35'
  - type: 'process'
    text: '不想修就按报废处理：破损机体符合回收条件时，按 50% 默认回收比例折成选定材料；一件机体值 6 C，一份材料都换不到时才会进入报废判断。'
    source: '据 Recycling.cs:13-31、Recycling.cs:43-55、Recycling.cs:56-64'
  - type: 'limit'
    text: '拆破损整件散热器时，三件子件按 25%、50% 或 75% 的比例判损；机体可能只是三者中坏掉的一件，也可能和导热、风扇一起全坏。'
    source: '据 ComponentAssembly.cs:255-330、ComponentRecipes.cs:196-201'
sources:
  - source: '拆解破损整件散热器'
    detail: '破损散热器拆件时按固定损伤比例挑出坏子件，通用机体是候选之一；拆出的机体保留破损标记，价值按完好价的五分之一算（据 ComponentAssembly.cs:255-330、ComponentAssembly.cs:28-35）。'
  - source: '机体成型机失败品'
    detail: '机体配方难度 1，基础良率 90%，失败时直接出破损机体，残值 6 C（据 ProductionCatalog.cs:112、ProductionOutput.cs:16-49、ComponentAssembly.cs:28-35）。'
    probability: '基础良率 90%，失败率一成'
related:
  - 'pcrepair.cooler_body'
  - 'pcrepair.cooler_fan_enhanced_broken'
  - 'pcrepair.cooler_thermal_t4_broken'
  - 'pcrepair.component_cooler_t4_broken'
  - 'pcrepair.batch_service_tool'
notes: '价值 6 C、占 2×2；完好价 30 C 的五分之一；修回要金属螺丝 ×1。本体通用、不带 T 档标签（据 ComponentAssembly.cs:28-35、PartProcessing.cs:98-99、ComponentRecipes.cs:222-225）。'
---
