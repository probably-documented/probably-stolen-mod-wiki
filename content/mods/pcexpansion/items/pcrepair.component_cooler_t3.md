---
item_id: 'pcrepair.component_cooler_t3'
mod: 'pcexpansion'
usage:
  - type: 'use'
    text: '装到主板的散热器槽；双塔本体按 T3 参与整机检测，和 T1–T5 的其余件同机都不会超出档位跨度上限。'
    source: '据 MachineLayout.cs:175、MachineAssessment.cs:20-35、zh.csv:293-298'
  - type: 'process'
    text: '拆件后得到通用机体、T3 导热模组与标准型散热器风扇；T3 风扇除了 3D打印耗材 ×1 还要线缆 ×1，T3 导热模组则要金属螺丝 ×12，是这一档开始明显变贵的维修。'
    source: '据 ComponentRecipes.cs:196-201、PartProcessing.cs:98-118'
  - type: 'sell'
    text: '完好件按 367 C 计；损坏后按 73 C 计，约原价两成，回收与议价都以这个基数为准。'
    source: '据 HardwareEconomyPrices.cs:33-47、ComponentCatalog.cs:141-149'
sources:
  - source: '洛夕硬件预订'
    detail: '每日配件目录会随机给出 T1–T4 的散热器型号，T3 双塔按目录刷新出现；下单后按到货日送来，到柜付款（据 ServerOrdersRuntime.cs:399-421、ServerOrderCatalog.cs:107-126）。'
  - source: '破损机箱（盲盒）拆卸'
    detail: '从破损机箱散热器槽掉落的整件，完好状态可直接装进主板；破损状态要先拆件修复（据 CaseContents.cs:5-9、CrateLootPlanner.cs:314-316）。'
    probability: '每格 65% 出件，出件中 40% 为破损'
related:
  - 'pcrepair.component_cooler_t2'
  - 'pcrepair.component_cooler_t4'
  - 'pcrepair.cooler_thermal_t3'
  - 'pcrepair.cooler_fan_standard'
  - 'pcrepair.component_motherboard_t3'
notes: '价值 367 C、占 2×2；档位 T3，整件档位取导热模组最低档；标准型风扇只到 T3，T4 起改用加强型（据 HardwareEconomyPrices.cs:33-47、ComponentCatalog.cs:97、ComponentRecipes.cs:318-320）。'
---
