---
item_id: 'dsc_test_supply_sterilcore'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '拖进器械消毒盒底部「安装灭菌芯」专用槽；那个槽一格只认灭菌芯，要消毒的器械放在盒内 10×8 的格子里，两者不能混放。'
    source: '据 TestMod.cs:8245-8265'
  - type: 'process'
    text: '点消毒：盒内所有可复用器械的污染一次清零（每件上限 100），只要清掉了污染就扣 1 点芯耐久；它只清污染、不补器械耐久，盒内本来没污染时只提示而不扣芯。'
    source: '据 TestMod.cs:8297-8328、SterilizationPlan.cs:11-27'
  - type: 'limit'
    text: '满耐久 30，一批 1 点，约够 30 批；耐久为 0 时消毒报「灭菌芯已耗尽，请更换」。芯自身没有污染值，不能连着消毒盒再翻新，耗尽后从库存移除。'
    source: '据 TestMod.cs:8287-8296、6100-6125、InstrumentProfiles.cs:39-46'
sources:
  - source: '维克托夜间诊所'
    detail: '开展医疗业务后在维克托货架购买，25 C，属「耗材补给」档；还没收徒时也能买到，买走约半秒补回。(据 ViktorShopCatalog.cs:44、TestMod.cs:15398-15411、17242-17288)'
  - source: '实习医生开局'
    detail: '以实习医生开局时随基础医疗箱发放一枚，箱内同时有消毒盒本体，开局就能直接消毒。(据 TestMod.cs:8597-8637)'
  - source: '备料页放入基础试用品'
    detail: '「放入基础试用品」会给库存里缺的灭菌芯补一枚，要求 2×2 空位，库存不足时停下并提示。(据 TestMod.cs:19905-19926、20103-20110)'
related:
  - 'dsc_test_supply_sterile'
  - 'dsc_test_supply_disinfectant'
  - 'dsc_test_supply_sterilepack'
  - 'dsc_test_supply_universal'
notes: '25 C、占 2×2、品类 MEDICAL；耐久 30、一次性耗材、每批消毒扣 1 点；只能装在消毒盒的专用槽里，单放库存没有任何作用（据 TestMod.cs:5803、8245-8296、19631、ViktorShopCatalog.cs:44）。'
---
