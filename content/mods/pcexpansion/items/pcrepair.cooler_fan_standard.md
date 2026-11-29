---
item_id: 'pcrepair.cooler_fan_standard'
mod: 'pcexpansion'
usage:
  - type: 'use'
    text: '在配件工作台组装 T1–T3 散热器时占风扇位：一件散热器要通用机体 ×1、导热模组 ×1、风扇模组 ×1；标准型是 T1–T3 的默认风扇规格，但风扇不参与配置 T 判定，散热器档位只由导热模组决定。'
    source: '据 ComponentRecipes.cs:196-201、ComponentRecipes.cs:319-325、ComponentAssembly.cs:110-155'
  - type: 'process'
    text: '标准型风扇坏了在配件工作台用 3D打印耗材 ×1 修回，恢复完好标准型、价值 20 C；不修就按报废回收折材料，破损件不能装进散热器。'
    source: '据 PartProcessing.cs:61-107、Recycling.cs:13-31'
  - type: 'craft'
    text: '在配件加工机按图纸造：3D打印耗材 ×1，加工费 2 C，3 点工作量，每批 24 件，基础良率 90%；图纸 60 C，第 6 天起在蓝图站开卖。'
    source: '据 ProductionCatalog.cs:147、ProductionCatalog.cs:68-78、ProductionRecipe.cs:58-78'
sources:
  - source: '拆解整件散热器'
    detail: '拆完好 T1–T3 散热器会拆出完好的标准型风扇；拆破损整件时风扇可能被打伤，损伤按 25%、50% 或 75% 的比例在三件子件里分配（据 ComponentRecipes.cs:319-325、ComponentAssembly.cs:255-330）。'
  - source: '配件加工机生产'
    detail: '标准型风扇配方只要 1 份 3D打印耗材，成品值 20 C；失败时出破损标准型风扇，残值 4 C（据 ProductionCatalog.cs:147、ProductionOutput.cs:16-49）。'
    probability: '基础良率 90%，失败率一成'
related:
  - 'pcrepair.cooler_fan_standard_broken'
  - 'pcrepair.cooler_fan_enhanced'
  - 'pcrepair.cooler_body'
  - 'pcrepair.cooler_thermal_t3'
  - 'pcrepair.component_cooler_t3'
notes: '价值 20 C、占 1×1；MATERIAL／PCREPAIR_COMPUTER_SUPPLIES，不带 T 档标签；破损形态值 4 C，修回 20 C 要 3D打印耗材 ×1（据 ComponentAssembly.cs:28-35、PartProcessing.cs:111-118、ComponentItemDefinitions.cs:331-334）。'
---
