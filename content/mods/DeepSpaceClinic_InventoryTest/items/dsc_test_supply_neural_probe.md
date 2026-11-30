---
item_id: 'dsc_test_supply_neural_probe'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '背部脊柱义体的第一阶段器械：按住左键沿两道纵切口中间拖动，显露整段脊椎，再点击已暴露的接口把义体接上去，然后才换神经接线笔走接线板。'
    source: '据 TestMod.cs:16159-16160、InstrumentProfiles.cs:18-22'
  - type: 'use'
    text: '脑机接口手术：用探针点击枕颈术区露出旧接口，器械自动切换到下一件后再点击放入芯片；脑部手术的必需器械清单会在基础六件之外额外加上神经探针。'
    source: '据 TestMod.cs:16180、11837-11840'
  - type: 'use'
    text: '义体金刚的脊髓核心同样先用探针拖过两道切口中间显露脊椎，再点接口接入核心。'
    source: '据 TestMod.cs:16133、16703-16708'
  - type: 'limit'
    text: '可重复使用：满耐久 8，每台手术只扣 1 点；每次使用污染 +8。脊柱手术要求洞巾、消毒 ≥76% 且使用前污染为 0，否则精神失控与精神损耗都会上升。'
    source: '据 TestMod.cs:5803-5826、5989-6009、8198-8204、6044-6049、SpinalSterility.cs:5-25'
sources:
  - source: '维克托夜间诊所'
    detail: '开展医疗业务后在维克托货架购买，180 C，归「医疗器械」档；需完成收徒后才摆上货架，买走约半秒补回。(据 ViktorShopCatalog.cs:49、TestMod.cs:15398-15411、17184-17192、17244-17288)'
related:
  - 'dsc_test_supply_neural_link'
  - 'dsc_test_implant_neural'
  - 'dsc_clinic_manual_neural'
  - 'dsc_clinic_manual_brain'
  - 'dsc_test_supply_universal'
notes: '180 C、占 2×2、品类 MEDICAL；耐久 8、每台手术 1 点、可复用并累积污染；脑机与脊柱手术都要带（据 TestMod.cs:5803、8785-8803、19631、ViktorShopCatalog.cs:49）。'
---
