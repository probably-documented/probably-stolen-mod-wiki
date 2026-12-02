---
item_id: 'dsc_test_supply_disinfectant'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '每台手术的第一步：按住左键在术区擦拭碘伏，覆盖达到 76% 后松手，自动换成洞巾；覆盖不足 76% 会在评估里记「术区消毒覆盖不足」。'
    source: '据 TestMod.cs:16119-16120、6029-6032'
  - type: 'use'
    text: '义体金刚这类多部位手术，每换一个部位（左右肩、腿、脊髓）都要重新消毒再铺巾；同台手术只消耗一次碘伏，多擦几遍不额外扣耐久。'
    source: '据 TestMod.cs:16128-16132、5989-6009'
  - type: 'limit'
    text: '一次性耗材：满耐久 5，每台手术扣 1 点，耐久归零后自动从库存移除；没有污染值，不能用器械消毒盒复用，用完得去维克托处补。'
    source: '据 TestMod.cs:5803、6102-6125、InstrumentProfiles.cs:39-44'
sources:
  - source: '维克托夜间诊所'
    detail: '开展医疗业务后在维克托货架购买，10 C，属「耗材补给」档；还没收徒时也能买到，买走约半秒补回。(据 ViktorShopCatalog.cs:43、TestMod.cs:15398-15411、17244-17288)'
  - source: '实习医生开局'
    detail: '以实习医生开局时随基础医疗箱发放一瓶，箱内共 9 件基础器械，只发一次。(据 TestMod.cs:8597-8640)'
  - source: '清创来访补给'
    detail: '接清创病人时若库存里没有可用碘伏，开局补给会把一瓶碘伏连同检测仪、洞巾、镊子、针线组合、纱布和清创手册放进原库存，要求库存有 2×2 空位。(据 TestMod.cs:17891-17904)'
related:
  - 'dsc_test_supply_sterilepack'
  - 'dsc_test_supply_dressing'
  - 'dsc_clinic_instrument_case'
  - 'dsc_clinic_manual_wound'
notes: '10 C、占 2×2、品类 MEDICAL；耐久 5、一次性、每台手术 1 点；开局医疗箱与清创补给都会带（据 TestMod.cs:5803、8785-8803、19631、ViktorShopCatalog.cs:43）。'
---
