---
item_id: 'dsc_test_supply_neural_link'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '背部脊柱义体（突触加速器、克伦齐科夫、斯安威斯坦）：神经探针显露脊椎后，点接口接入义体进入接线板；按回车或空格启动信号，用 WASD 引导光点避开电路障碍送到出口，可提前三格输入方向，撞板后重新接入只重试当前板。'
    source: '据 TestMod.cs:16159-16162、InstrumentProfiles.cs:18-22'
  - type: 'use'
    text: '脑机接口手术：探针露出旧接口、放入芯片后改用接线笔，每块板把信号送到出口；全部接通后看同步条，指针到中央安全区时按空格或回车确认。'
    source: '据 TestMod.cs:16179-16182、InstrumentProfiles.cs:15-18'
  - type: 'use'
    text: '义体金刚的脊髓核心部分也把它列为必需器械，和神经探针一起接在探针显露脊椎之后。'
    source: '据 TestMod.cs:16133-16134、16703-16708'
  - type: 'limit'
    text: '可重复使用：满耐久 8，每台手术只扣 1 点；每次使用污染 +8。脊柱手术要求严格无菌（洞巾、消毒 ≥76%、使用前污染为 0），否则精神失控概率明显升高。'
    source: '据 TestMod.cs:5803-5826、5989-6009、8198-8204、6044-6049、SpinalSterility.cs:5-25'
sources:
  - source: '维克托夜间诊所'
    detail: '开展医疗业务后在维克托货架购买，240 C，归「医疗器械」档；需完成收徒后才摆上货架，买走约半秒补回。(据 ViktorShopCatalog.cs:54、TestMod.cs:15398-15411、17184-17192、17244-17288)'
related:
  - 'dsc_test_supply_neural_probe'
  - 'dsc_test_implant_neural'
  - 'dsc_clinic_manual_neural'
  - 'dsc_test_implant_brain'
  - 'dsc_test_supply_universal'
notes: '240 C、占 2×2、品类 MEDICAL；耐久 8、每台手术 1 点、可复用并累积污染；脑机与脊柱两套接线小游戏共用这一件（据 TestMod.cs:5803、8785-8803、19631、ViktorShopCatalog.cs:54）。'
---
