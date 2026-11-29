---
item_id: 'pcrepair.cooler_body'
mod: 'pcexpansion'
usage:
  - type: 'use'
    text: '在配件工作台组装散热器时占机体位：一件散热器要通用机体 ×1、导热模组 ×1、风扇模组 ×1，缺机体不能组装；装成后的整件价值按三件实物当前价值相加，机体本身不决定散热器的 T 档。'
    source: '据 ComponentRecipes.cs:196-201、ComponentAssembly.cs:110-155'
  - type: 'process'
    text: '机体本身是通用规格，不带 T1–T5 档位标签；拆整件散热器时完好件会拆出完好的通用机体，破损整件则按 25%、50% 或 75% 的比例把三件里的若干件判损。'
    source: '据 ComponentRecipes.cs:222-225、ComponentAssembly.cs:255-330、ComponentItemDefinitions.cs:331-334'
  - type: 'craft'
    text: '在机体成型机按图纸造：不需要材料，熔炼仓 44 mL 溶液，7 点工作量，每批 12 件，基础良率 90%；图纸 60 C，第 6 天起在蓝图站开卖。'
    source: '据 ProductionCatalog.cs:112、ProductionCatalog.cs:68-78、ProductionRecipe.cs:58-78'
sources:
  - source: '拆解整件散热器'
    detail: '把完好或破损的整件散热器送进配件工作台拆开，按配方生成通用机体、导热模组和风扇模组；完好整件拆出的机体是完好的，破损整件拆出的机体可能带伤（据 ComponentRecipes.cs:196-201、ComponentAssembly.cs:255-330）。'
  - source: '机体成型机生产'
    detail: '机体配方难度 1，无输入材料，成品值 30 C；失败时出破损机体，残值 6 C（据 ProductionCatalog.cs:112、ProductionOutput.cs:16-49、ComponentAssembly.cs:28-35）。'
    probability: '基础良率 90%，失败率一成'
related:
  - 'pcrepair.cooler_body_broken'
  - 'pcrepair.cooler_fan_standard'
  - 'pcrepair.cooler_thermal_t4'
  - 'pcrepair.component_cooler_t4'
  - 'pcrepair.component_motherboard_t4'
notes: '价值 30 C、占 2×2；MATERIAL／PCREPAIR_COMPUTER_SUPPLIES，不带 T 档标签；破损形态值 6 C，修回 30 C 要金属螺丝 ×1（据 ComponentItemDefinitions.cs:285-347、ComponentAssembly.cs:28-35、PartProcessing.cs:98-99）。'
---
