---
item_id: 'dsc_test_supply_sterilepack'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '消毒第二步：碘伏覆盖达到 76% 松手后自动切到洞巾，点一下术区铺上，铺好后术区周围变绿；不会先铺巾再补涂碘伏。'
    source: '据 TestMod.cs:16119-16120、6028-6032'
  - type: 'use'
    text: '每个部位都要重新铺：义体金刚换到右肩、腿、脊髓时都从碘伏开始，漏铺会在术后评估里记「未准备洞巾」。'
    source: '据 TestMod.cs:16128-16132、6028-6032'
  - type: 'limit'
    text: '一次性耗材：满耐久 5，每台手术 1 点，归零后自动从库存移除；没有污染值，消毒盒的格子不收它，用完只能去维克托处补。'
    source: '据 TestMod.cs:5803、6100-6125、8246-8248'
sources:
  - source: '维克托夜间诊所'
    detail: '开展医疗业务后在维克托货架购买，12 C，属「耗材补给」档；还没收徒时也能买到，买走约半秒补回。(据 ViktorShopCatalog.cs:42、TestMod.cs:15398-15411、17242-17288)'
  - source: '实习医生开局'
    detail: '以实习医生开局时随基础医疗箱发放一张，箱内的 9 件器械包含洞巾。(据 TestMod.cs:8597-8637)'
  - source: '清创缝合测试用品'
    detail: '接清创病人时，备料页的领取按钮会把洞巾连同检测仪、碘伏、镊子、针线组合、纱布和清创手册放进原库存，要求 2×2 空位；实习医生开局没有这个按钮。(据 TestMod.cs:17867-17888、17890-17902)'
related:
  - 'dsc_test_supply_disinfectant'
  - 'dsc_test_supply_dressing'
  - 'dsc_test_supply_closure'
  - 'dsc_test_supply_scan'
notes: '12 C、占 2×2、品类 MEDICAL；耐久 5、一次性、每台手术 1 点；只在碘伏之后使用，铺巾前后术区颜色会变化（据 TestMod.cs:5803、16119-16120、19631、ViktorShopCatalog.cs:42）。'
---
