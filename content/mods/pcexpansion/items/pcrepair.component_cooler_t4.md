---
item_id: 'pcrepair.component_cooler_t4'
mod: 'pcexpansion'
usage:
  - type: 'use'
    text: '装进主板的散热器槽；一体式水冷按 T4 件参与整机检测，和 T1–T5 的其余件同机都不会因档位跨度超限，适合把高功耗配置压在同一档预算里。'
    source: '据 MachineLayout.cs:175、MachineAssessment.cs:46-49、ComponentAssembly.cs:122-141'
  - type: 'process'
    text: '在配件工作台拆成通用机体、T4 导热模组与加强型散热器风扇；T4 起风扇规格换成加强型，导热模组修复要金属螺丝 ×19，整件本身仍然没有维修配方。'
    source: '据 ComponentRecipes.cs:196-201、ComponentRecipes.cs:318-320、PartProcessing.cs:98-118'
  - type: 'sell'
    text: '完好件按 544 C 计，破损后按 109 C 计；直接卖破损件前先算清拆件修好的材料成本，T4 子件的修复料不便宜。'
    source: '据 HardwareEconomyPrices.cs:33-47、ComponentCatalog.cs:141-149'
sources:
  - source: '洛夕硬件预订'
    detail: '每日配件目录的 T1–T4 里会刷出一体式水冷，属于配件预订而不是设备预订；洛夕剧情解锁后才能在机房电脑下单（据 ServerOrdersRuntime.cs:399-421、ServerOrderCatalog.cs:25-26、zh.csv:569）。'
  - source: '破损机箱（盲盒）拆卸'
    detail: '破损机箱散热器槽掉落整件，完好件能直接装机，破损件要先拆后修（据 CaseContents.cs:5-9、CrateLootPlanner.cs:87-100）。'
    probability: '每格 65% 出件，出件中 40% 为破损'
related:
  - 'pcrepair.component_cooler_t3'
  - 'pcrepair.component_cooler_t5'
  - 'pcrepair.cooler_thermal_t4'
  - 'pcrepair.cooler_fan_enhanced'
  - 'pcrepair.component_motherboard_t4'
notes: '价值 544 C、占 2×2；档位 T4，整件档位取导热模组最低档，标准风扇从 T4 起换成加强型（据 HardwareEconomyPrices.cs:33-47、ComponentCatalog.cs:97、ComponentRecipes.cs:318-320）。'
---
