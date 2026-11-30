---
item_id: 'dsc_clinic_chip_decoder'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'process'
    text: '双击打开原生机器窗口：原胚槽只收加密芯片原胚，装好电池后点「破解」。第一次点破解就掷出最终芯片等级并记在原胚的存档标签里，之后每天推进 25 点，满 100 点在出货口出货，原胚随之消耗一枚。'
    source: '据 TestMod.cs:2339-2381、2510-2552、2579-2605、BrainChipAcquisition.cs:55-66'
  - type: 'limit'
    text: '每天只算一次：机器和原胚当天都写工作日记，第二次过夜不会推进；基础耗电 10 kJ，通用模组能调速度与耗电。出货口放不下时保留这一枚的破解结果、不扣原胚，腾出空位再点破解即可。'
    source: '据 TestMod.cs:2318-2333、2454-2473、2579-2585'
  - type: 'order'
    text: '这台机器本身不进加工链，只在维克托的货架上卖：需要先由维克托引荐并开启脑机线，且医疗声望到 80，加密原胚、破解器和枕颈手术手册才会一起上架。'
    source: '据 TestMod.cs:2274-2277、17198、BrainInterfaceCourse.cs:37-48'
sources:
  - source: '维克托夜间诊所'
    detail: '开展医疗业务后到维克托的夜间诊所，在货架上用 500 C 买，属「医疗器械」档；买走约半秒就补回货架，等同不限量。(据 ViktorShopCatalog.cs:19、63、TestMod.cs:17244-17249、17420-17426)'
related:
  - 'dsc_clinic_mold_brain'
  - 'dsc_clinic_chip_coprocessor'
  - 'dsc_clinic_chip_military'
  - 'dsc_clinic_chip_relic'
notes: '500 C、占 2×2，品类是 MEDICAL 加 MACHINE；原胚槽只认加密芯片原胚，出货口只认四档脑机芯片；不能直接使用或激活，只能双击开机器窗口（据 ViktorShopCatalog.cs:63、TestMod.cs:2356-2358、2377-2381）。'
---
