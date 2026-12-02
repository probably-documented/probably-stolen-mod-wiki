---
item_id: 'pcrepair.cooler_fan_enhanced_broken'
mod: 'pcexpansion'
usage:
  - type: 'process'
    text: '在配件工作台维修：加强型风扇吃 3D打印耗材 ×1、线缆 ×1，修好后恢复成完好加强型、价值 40 C；破损状态不能装进散热器。'
    source: '据 PartProcessing.cs:61-107、ComponentAssembly.cs:28-35'
  - type: 'process'
    text: '不修就按报废回收：破损加强型风扇符合回收条件时，按 50% 默认比例折成选定材料；值 8 C 的破损件通常只够换极少量材料。'
    source: '据 Recycling.cs:13-31、Recycling.cs:43-55、Recycling.cs:56-64'
  - type: 'limit'
    text: '破损整件散热器拆件时，风扇是三件子件之一，可能按 25%、50% 或 75% 的损伤比例被打坏；同一件整件拆出的其他子件也可能同时带伤。'
    source: '据 ComponentAssembly.cs:255-330、ComponentRecipes.cs:196-201'
sources:
  - source: '拆解破损整件散热器'
    detail: '从破损 T4/T5 散热器拆出的加强型风扇会保留破损标记，价值按完好价 40 C 的五分之一算；整件拆件至少坏一件，运气差时三件全坏（据 ComponentAssembly.cs:255-330、ComponentAssembly.cs:28-35）。'
  - source: '配件加工机失败品'
    detail: '加强型风扇基础良率 87%，失败时直接出破损加强型风扇，残值 8 C（据 ProductionCatalog.cs:148-152、ProductionOutput.cs:16-49、ComponentAssembly.cs:28-35）。'
    probability: '基础良率 87%，失败率一成多'
related:
  - 'pcrepair.cooler_fan_enhanced'
  - 'pcrepair.cooler_fan_standard_broken'
  - 'pcrepair.cooler_body_broken'
  - 'pcrepair.cooler_thermal_t5_broken'
  - 'pcrepair.component_cooler_t5_broken'
notes: '价值 8 C、占 1×1；完好价 40 C 的五分之一；修回要 3D打印耗材 ×1、线缆 ×1。没有 T 档标签，破损只影响能不能组装（据 ComponentAssembly.cs:28-35、PartProcessing.cs:111-118、ComponentItemDefinitions.cs:331-334）。'
---
