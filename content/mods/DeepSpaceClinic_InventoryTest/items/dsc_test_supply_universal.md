---
item_id: 'dsc_test_supply_universal'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '准备区放一件就能顶整套器械：手术里当前需要哪种（柳叶刀、电锯、眼科刀、探针、拉钩、肌腱钳、张力计、接线钳、针线、固定钉等）都直接选它，开台前的器械清单也由它满足。'
    source: '据 TestMod.cs:11817-11824、11848-11858、16703-16707、16116-16194'
  - type: 'use'
    text: '内置耗材：碘伏、洞巾、纱布也由它代替，开台前不用另备这三样；但义体金刚的机械臂、机械腿、脊髓核心和总成仍要分别备齐，不能由它顶。'
    source: '据 TestMod.cs:19591-19592、11735、16698-16707'
  - type: 'process'
    text: '满耐久 40，一台手术只扣 1 点（中断不扣）；它算可复用器械，会随手术累积污染，每次接触 +8，可在器械消毒盒里配灭菌芯清理。'
    source: '据 TestMod.cs:5803、5989-6009、8198-8206、InstrumentProfiles.cs:39-46'
  - type: 'order'
    text: '维克托处 5000 C，只有收徒后才会摆上货架，收徒前货架直接跳过它；它不走测试发放，备料页的试用品按钮也补不到。'
    source: '据 ViktorShopCatalog.cs:58、TestMod.cs:17184-17217、19905-19926'
sources:
  - source: '维克托夜间诊所'
    detail: '开展医疗业务并完成收徒后才会出现，5000 C，是货架上最贵的器械；买走约半秒补回同一件，图标用 dsc_supply_universal。(据 ViktorShopCatalog.cs:58、TestMod.cs:17190-17193、17242-17288)'
related:
  - 'dsc_test_supply_sterile'
  - 'dsc_test_supply_scan'
  - 'dsc_test_supply_saw'
  - 'dsc_clinic_instrument_case'
notes: '5000 C、占 2×2、品类 MEDICAL；耐久 40、每台手术 1 点、可复用并累积污染；替代范围是器械加碘伏洞巾纱布，原胚、手册、义体组件不在内（据 TestMod.cs:5803、19587-19594、16698-16707、ViktorShopCatalog.cs:58）。'
---
