---
item_id: 'pcrepair.component_cooler_t2'
mod: 'pcexpansion'
usage:
  - type: 'use'
    text: '装进主板的散热器槽（每块主板一个），双塔本体配上 T2 导热模组后按 T2 散热件参与整机检测；缺它整机判缺件。'
    source: '据 MachineLayout.cs:175、MachineAssessment.cs:20-35、ComponentAssembly.cs:122-141'
  - type: 'process'
    text: '在配件工作台拆成散热器通用机体、T2 导热模组与标准型散热器风扇；整件损坏时没有整件维修配方，要拆开先把 T2 导热模组修好（金属螺丝 ×5）再装回。'
    source: '据 ComponentRecipes.cs:196-201、PartProcessing.cs:98-118、ComponentAssembly.cs:376-378'
  - type: 'sell'
    text: '按 189 C 的价值结算；破损后只按 38 C 计，回收预算也跟着缩到约两成。'
    source: '据 HardwareEconomyPrices.cs:33-47、ComponentCatalog.cs:141-149'
sources:
  - source: '洛夕硬件预订'
    detail: '机房电脑的每日配件目录里有 10 款 T1–T4 型号，双塔散热器按当天目录出现，下单后按到货日送到店里（据 ServerOrdersRuntime.cs:399-421、ServerOrderCatalog.cs:107-126、zh.csv:569）。'
  - source: '破损机箱（盲盒）拆卸'
    detail: '机箱的散热器槽掉落整件时有完好与破损两种结果；完好件直接可用，破损件先拆后修（据 CaseContents.cs:5-9、CrateLootPlanner.cs:87-100）。'
    probability: '每格 65% 出件，出件中 40% 为破损'
related:
  - 'pcrepair.component_cooler_t1'
  - 'pcrepair.component_cooler_t3'
  - 'pcrepair.cooler_thermal_t2'
  - 'pcrepair.cooler_fan_standard'
  - 'pcrepair.component_motherboard_t2'
notes: '价值 189 C、占 2×2；档位 T2，整件档位取导热模组最低档；任一子件破损时整件也判破损（据 HardwareEconomyPrices.cs:33-47、ComponentCatalog.cs:97、ComponentAssembly.cs:122-141、ComponentAssembly.cs:376-378）。'
---
