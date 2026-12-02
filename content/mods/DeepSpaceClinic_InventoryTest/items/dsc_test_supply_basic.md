---
item_id: 'dsc_test_supply_basic'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '切开阶段的基础器械：前臂、胸腹、腿部、手掌、后颈和脊柱都用它。普通部位按住左键沿中线拖开完整切口，脊柱要沿左右两侧各拖一道纵切口；眼部换眼科刀，整臂置换换手术电锯。'
    source: '据 TestMod.cs:16119-16120、16149、InstrumentProfiles.cs:5-37、SurgerySession.cs:98-132'
  - type: 'limit'
    text: '可重复使用器械耐久 8 点，同一台手术里无论用几次只扣 1 点，用完自动从库存移除；不能当固定钉或缝合线用，切开阶段选错器械会被记为一次失误。'
    source: '据 TestMod.cs:5792-5818、5987-6008、6109-6122、SurgerySession.cs:372-388、755-786'
  - type: 'limit'
    text: '用过的柳叶刀每台积 8 点污染，污染到 25 起会在术后评估里扣分（每 25 点扣 2 分，最多 8 分）；脊柱手术要求术前污染为 0，否则塌陷率从 0 抬到 60% 起。想继续用得先放进器械消毒盒清洗。'
    source: '据 TestMod.cs:8190-8204、6036-6046、8240-8330、SpinalSterility.cs:13-30'
  - type: 'order'
    text: '维克托夜间诊所 120 C，属于收徒前就能买的基础耗材；买走约半秒后自动补货，不限量。'
    source: '据 ViktorShopCatalog.cs:40、TestMod.cs:15398-15408、17242-17289'
sources:
  - source: '维克托夜间诊所'
    detail: '标价 120 C，收徒前后都在货架上；付款后货架约半秒补回一件。(据 ViktorShopCatalog.cs:40、TestMod.cs:15398-15408、17242-17289)'
  - source: '行医开局与测试台'
    detail: '实习生开局的医疗箱内就含柳叶刀、镊子、针线、消毒用品等 9 件；测试台「放入基础试用品」按 20 种器械补空缺。(据 TestMod.cs:8615-8635、19905-19926)'
related:
  - 'dsc_test_supply_closure'
  - 'dsc_test_supply_micro_forceps'
  - 'dsc_test_supply_disinfectant'
  - 'dsc_clinic_manual_wound'
  - 'dsc_clinic_manual_hands'
notes: '120 C、占 2×2、耐久 8；属可重复使用器械（会积污染），不是一次性耗材；同台只结算 1 点耐久（据 TestMod.cs:5803、5987-6008、InstrumentProfiles.cs:39-46、ViktorShopCatalog.cs:40）。'
---
