---
item_id: 'dsc_test_supply_dressing'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '收尾步骤：缝合完成后点击术区覆盖纱布，包扎完成才进入结算；清创手术的成败判定也要求已经包扎（dressed），漏掉这一步不算处理完成。'
    source: '据 TestMod.cs:16193、18268-18285、WoundCare.cs:51-61'
  - type: 'use'
    text: '多部位手术每个部位收尾都要盖一次纱布（义体金刚的腿部与脊髓两段就各要缝合并盖纱布），同一台手术仍只扣 1 点耐久。'
    source: '据 TestMod.cs:16125-16135、5989-6009'
  - type: 'limit'
    text: '一次性耗材：满耐久 5，每台手术扣 1 点，耐久归零后自动从库存移除；不参与污染累积，也不能用消毒盒翻新。'
    source: '据 TestMod.cs:5803、6102-6125、InstrumentProfiles.cs:39-44'
sources:
  - source: '维克托夜间诊所'
    detail: '开展医疗业务后在维克托货架购买，8 C，属「耗材补给」档，是货架上最便宜的补给；还没收徒时也能买到，买走约半秒补回。(据 ViktorShopCatalog.cs:47、TestMod.cs:15398-15411、17244-17288)'
  - source: '实习医生开局'
    detail: '以实习医生开局时随基础医疗箱发放一卷，箱内的纱布是开局 9 件器械之一。(据 TestMod.cs:8597-8640)'
  - source: '清创来访补给'
    detail: '接清创病人时若没有可用纱布，补给会把一卷纱布连同检测仪、洞巾、碘伏、镊子、针线组合和清创手册放进原库存，需要 2×2 空位。(据 TestMod.cs:17891-17904)'
related:
  - 'dsc_test_supply_closure'
  - 'dsc_test_supply_disinfectant'
  - 'dsc_clinic_manual_wound'
  - 'dsc_clinic_instrument_case'
notes: '8 C、占 2×2、品类 MEDICAL；耐久 5、一次性、每台手术 1 点；只在缝合之后使用，术前准备区要留好位置（据 TestMod.cs:5803、8785-8803、19631、ViktorShopCatalog.cs:47）。'
---
