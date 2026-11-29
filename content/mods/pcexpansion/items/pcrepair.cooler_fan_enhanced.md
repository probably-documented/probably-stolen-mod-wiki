---
item_id: 'pcrepair.cooler_fan_enhanced'
mod: 'pcexpansion'
usage:
  - type: 'use'
    text: '在配件工作台组装 T4、T5 散热器时占风扇位：一件散热器要通用机体 ×1、导热模组 ×1、风扇模组 ×1；加强型是 T4 起的默认风扇规格，但风扇不参与配置 T 判定，散热器档位只由导热模组决定。'
    source: '据 ComponentRecipes.cs:196-201、ComponentRecipes.cs:319-325、ComponentAssembly.cs:110-155'
  - type: 'process'
    text: '加强型风扇坏了在配件工作台用 3D打印耗材 ×1、线缆 ×1 修回，恢复完好加强型、价值 40 C；不修就按报废回收折材料，破损件不能装进散热器。'
    source: '据 PartProcessing.cs:61-107、Recycling.cs:13-31'
  - type: 'craft'
    text: '在配件加工机按图纸造：3D打印耗材 ×1、金属螺丝 ×1，加工费 5 C，4 点工作量，每批 24 件，基础良率 87%；图纸 60 C，第 24 天起在蓝图站开卖。'
    source: '据 ProductionCatalog.cs:148-152、ProductionCatalog.cs:68-78、ProductionRecipe.cs:58-78'
sources:
  - source: '拆解整件散热器'
    detail: '拆完好 T4/T5 散热器会拆出完好的加强型风扇；拆破损整件时风扇可能被打伤，损伤按 25%、50% 或 75% 的比例在三件子件里分配（据 ComponentRecipes.cs:319-325、ComponentAssembly.cs:255-330）。'
  - source: '配件加工机生产'
    detail: '加强型风扇配方以 3D打印耗材和金属螺丝各 1 为料，成品值 40 C；失败时出破损加强型风扇，残值 8 C（据 ProductionCatalog.cs:148-152、ProductionOutput.cs:16-49）。'
    probability: '基础良率 87%，失败率一成多'
related:
  - 'pcrepair.cooler_fan_standard'
  - 'pcrepair.cooler_fan_enhanced_broken'
  - 'pcrepair.cooler_body'
  - 'pcrepair.cooler_thermal_t5'
  - 'pcrepair.component_cooler_t5'
notes: '价值 40 C、占 1×1；MATERIAL／PCREPAIR_COMPUTER_SUPPLIES，不带 T 档标签；破损形态值 8 C，修回 40 C 要 3D打印耗材 ×1、线缆 ×1（据 ComponentAssembly.cs:28-35、PartProcessing.cs:111-118、ComponentItemDefinitions.cs:331-334）。'
---
