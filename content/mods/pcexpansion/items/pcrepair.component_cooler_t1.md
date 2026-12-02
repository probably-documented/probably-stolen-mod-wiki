---
item_id: 'pcrepair.component_cooler_t1'
mod: 'pcexpansion'
usage:
  - type: 'use'
    text: '整机装配时装进主板的散热器槽，每块主板恰好一个；缺散热器的配置在检测时会被判为缺件，整机不能上架。'
    source: '据 MachineLayout.cs:175、MachineAssessment.cs:20-35、zh.csv:270'
  - type: 'process'
    text: '在配件工作台拆开，按标准配置得到散热器通用机体、T1 导热模组与标准型散热器风扇各一件；整件坏了没有整件维修配方，只能拆成子件，修好 T1 导热模组（金属螺丝 ×2）再装回去。'
    source: '据 ComponentRecipes.cs:196-201、PartProcessing.cs:98-118、ComponentAssembly.cs:376-378'
  - type: 'limit'
    text: 'T1 会把整机最低档拉到 1，检测要求最高档减最低档不超过 3，所以它只能配进最高 T4 的整机；同机出现 T5 件会判档位越界。'
    source: '据 ComponentAssembly.cs:122-141、MachineAssessment.cs:46-49'
sources:
  - source: '洛夕硬件预订'
    detail: '洛夕剧情解锁后，机房电脑的配件预订每天给 10 款 T1–T4 型号，下单后按到货日送到店里，到柜付款；散热器是其中一个品类（据 ServerOrdersRuntime.cs:399-421、ServerOrderCatalog.cs:14-16、ServerOrderCatalog.cs:107-126、zh.csv:569）。'
  - source: '破损机箱（盲盒）拆卸'
    detail: '破损机箱按槽位掉落配件，散热器占其中一个槽位；拆开的完好件可直接装机，破损件要先拆件修复（据 CaseContents.cs:5-9、CrateLootPlanner.cs:87-100、CrateLootPlanner.cs:314-316）。'
    probability: '每格 65% 出件，出件中 40% 为破损'
related:
  - 'pcrepair.component_cooler_t2'
  - 'pcrepair.cooler_thermal_t1'
  - 'pcrepair.cooler_fan_standard'
  - 'pcrepair.cooler_body'
  - 'pcrepair.component_motherboard_t1'
notes: '价值 100 C、占 2×2；MATERIAL／PCREPAIR_COMPUTER_SUPPLIES，档位 T1；整件档位取导热模组的最低档，任一子件破损则整件也判破损（据 HardwareEconomyPrices.cs:33-47、ComponentCatalog.cs:97、ComponentAssembly.cs:122-141、ComponentAssembly.cs:376-378）。'
---
