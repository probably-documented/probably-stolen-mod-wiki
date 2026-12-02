---
item_id: 'dsc_test_supply_closure'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '缝合阶段的专用器械：在切口周围不同位置轻点左键，逐针把切口缝上；也可以按住左键横跨切口拖动，一次拉完一段。缝完这一阶段才轮到纱布包扎，整臂置换则根本不会进缝合步。'
    source: '据 TestMod.cs:8793-8795、16192-16193、SurgerySession.cs:8-10、755-786'
  - type: 'limit'
    text: '可重复使用器械耐久 8 点；同一台手术里多个部位都用它，也只扣 1 点耐久，结束后统一结算。用完后自动从库存移除，不能靠换图标续用。'
    source: '据 TestMod.cs:5803、5987-6008、6109-6122、InstrumentWear.cs:12-39'
  - type: 'limit'
    text: '每台手术给它加 8 点污染，污染到 25 起会在术后评估里扣分（每 25 点扣 2 分，最多 8 分）；脊柱手术要求术前零污染。清洗要去器械消毒盒，装灭菌芯后点消毒，清理污染但不回耐久。'
    source: '据 TestMod.cs:8190-8204、6036-6046、8240-8330、SpinalSterility.cs:13-30'
  - type: 'order'
    text: '维克托夜间诊所 40 C，收徒前就在基础耗材档里；售出后约半秒补回，日常缝合用量大也不用攒。'
    source: '据 ViktorShopCatalog.cs:46、TestMod.cs:15398-15408、17242-17289'
sources:
  - source: '维克托夜间诊所'
    detail: '标价 40 C，是维克托货架最便宜的器械之一；收徒前也能买，补货不受每日限购。(据 ViktorShopCatalog.cs:46、TestMod.cs:15398-15408、17242-17289)'
  - source: '测试台与清创包'
    detail: '「放入基础试用品」会补针线组合；清创测试包也把它和检测仪、洞巾、碘伏、镊子、纱布、清创手册一起发出。(据 TestMod.cs:19905-19926、17890-17902)'
related:
  - 'dsc_test_supply_basic'
  - 'dsc_test_supply_dressing'
  - 'dsc_clinic_manual_wound'
  - 'dsc_clinic_instrument_case'
  - 'dsc_test_implant_hands'
notes: '40 C、占 2×2、耐久 8；属可重复使用器械（会积污染），同台多部位只扣 1 点耐久；只在缝合步生效，整臂置换流程不经过这一步（据 TestMod.cs:5803、8793-8795、1083-1094、InstrumentProfiles.cs:39-46）。'
---
