---
item_id: 'dsc_clinic_manual_wound'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '双击翻两页：第一页列碘伏、洞巾、镊子、针线组合、纱布，并注明清创不需要义体也不需要麻醉；第二页是五步顺序，碘伏擦到覆盖 76% 松手自动换洞巾，点术区铺巾，镊子清掉异物，针线在各处缝合，最后盖纱布。术中不能翻页。'
    source: '据 TestMod.cs:11756-11805、16119-16120、5868-5869'
  - type: 'learn'
    text: '开台前照这一页核对用品：缺件或耐久耗尽会被拦下，器械由系统按部位自动切换；消毒器械和给患者皮肤上碘伏是两件事，只做前者仍会算消毒不足。'
    source: '据 TestMod.cs:11770-11800、16119-16120、InstrumentProfiles.cs:5-37'
  - type: 'order'
    text: '维克托夜间诊所 200 C，属「手术手册」档；还没被收徒时，这是他货架上唯一能买的诊所手册（医疗箱与资格证同列）。'
    source: '据 ViktorShopCatalog.cs:88、TestMod.cs:15388-15401'
sources:
  - source: '开展医疗业务时的引荐'
    detail: '付费开店后等维克托来访，引荐对话结束会一次性给医疗箱、这本清创缝合手册和执业医师资格证，并把清创患者排班打开。(据 TestMod.cs:3266-3292)'
  - source: '见习医师开局'
    detail: '选「见习医师」开局时随医疗箱一起放入原库存，不用先买业务。(据 TestMod.cs:8589-8606)'
  - source: '维克托夜间诊所'
    detail: '收徒与否都能在货架上看到，200 C 买走，约半秒后补回一本。(据 ViktorShopCatalog.cs:88、TestMod.cs:17242-17249)'
related:
  - 'dsc_clinic_manual_practice'
  - 'dsc_test_supply_scan'
  - 'dsc_test_supply_closure'
  - 'dsc_test_supply_disinfectant'
notes: '占 2×2、标价 200，品类 MEDICAL；手册不消耗，但手术开始后到结束前都读不了；备料窗口右侧的手册架对同名手册只摆一本（据 TestMod.cs:5864、11054-11059、15502-15511）。'
---
