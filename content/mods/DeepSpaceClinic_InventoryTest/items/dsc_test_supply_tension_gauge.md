---
item_id: 'dsc_test_supply_tension_gauge'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '肌腱接对后立刻出现张力条，指针来回扫动；在绿区（约占刻度的 22%）按空格或回车、也可以点确认完成校正，没校正就不能连下一根。'
    source: '据 TestMod.cs:16171-16172、TendonConnection.cs:35-67、97-106'
  - type: 'use'
    text: '绿区中心每根随机落在 0.3 到 0.7 之间，指针速度随义体品质提高：低 0.5、中 0.8、高 1.6，高品质手术要更快按下去。'
    source: '据 TendonConnection.cs:51-67、134-171、ClinicPricing.cs:47-54'
  - type: 'limit'
    text: '可复用：满耐久 8，每台手术只扣 1 点，中断不扣；和肌腱钳一样每次接触污染 +8，使用前污染达到 25 会记扣分，需在器械消毒盒里清理，耗尽自动移除。'
    source: '据 TestMod.cs:5803-5826、5989-6009、6036-6039、6100-6125、8198-8206'
sources:
  - source: '维克托夜间诊所'
    detail: '开展医疗业务并完成收徒后才会摆上货架，200 C，归「医疗器械」档；买走约半秒补回。(据 ViktorShopCatalog.cs:56、TestMod.cs:15398-15411、17184-17217、17242-17288)'
  - source: '备料页放入基础试用品'
    detail: '「放入基础试用品」会补齐库存里缺的张力计，逐件要求 2×2 空位，库存不足时停下。(据 TestMod.cs:19905-19926、20103-20110)'
related:
  - 'dsc_test_supply_tendon_clamp'
  - 'dsc_test_supply_basic'
  - 'dsc_test_supply_closure'
  - 'dsc_clinic_manual_tendons'
notes: '200 C、占 2×2、品类 MEDICAL；耐久 8、每台手术 1 点、可复用并累积污染；只在接对肌腱后使用，接口全接完并校正后才放行缝合（据 TestMod.cs:16171-16172、5803、19631、ViktorShopCatalog.cs:56）。'
---
