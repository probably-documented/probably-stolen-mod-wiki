---
item_id: 'dsc_clinic_mold_brain'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'process'
    text: '唯一去处是芯片破解器的原胚槽：点破解时掷出最终芯片等级并记在原胚标签上，之后每天推进 25 点，满 100 点在出货口出一枚芯片并消耗这一枚原胚；不需要配方材料和助焊剂，但要装电池。'
    source: '据 TestMod.cs:2361-2389、2510-2552、2579-2605'
  - type: 'limit'
    text: '义体加工炉的原胚槽明确排除它，锻造入口也会直接报「请放入芯片破解器」；破解器出货口只收四档脑机芯片，放不下时保留这一枚的破解进度、不扣原胚。'
    source: '据 TestMod.cs:7526、6753-6757、2381'
  - type: 'order'
    text: '维克托夜间诊所 2000 C；要先被维克托引荐开启脑机线，并且医疗声望到 80，原胚、破解器和枕颈脑机接口手册才一起上架。'
    source: '据 TestMod.cs:17198、ViktorShopCatalog.cs:62-64、BrainInterfaceCourse.cs:8-48'
sources:
  - source: '维克托夜间诊所'
    detail: '脑机线开启后花 2000 C 买，属「义体原胚」档；买走约半秒补回一个，筹码是医疗声望与 Relic 剧情而不是库存。(据 ViktorShopCatalog.cs:62、TestMod.cs:17242-17249、17198)'
  - source: '芯片破解器'
    detail: '把原胚拖进破解器原胚槽再点破解才消耗；同一天机器与原胚各只记一次工作日记，第二次过夜不推进。(据 TestMod.cs:2520-2540、2579-2585)'
related:
  - 'dsc_clinic_chip_decoder'
  - 'dsc_clinic_chip_coprocessor'
  - 'dsc_clinic_manual_brain'
  - 'dsc_clinic_chip_relic'
notes: '2000 C、占 2×2，每枚只出一枚芯片；等级概率随声望与 Relic 剧情变化，低于 100 必出基础接口，100–149 为 65／35，150–199 为 40／40／20，200 且有剧情为 35／35／25／5（据 TestMod.cs:2263-2266、BrainChipAcquisition.cs:19-34）。'
---
