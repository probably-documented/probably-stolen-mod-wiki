---
item_id: 'dsc_test_supply_deep_retractor'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '胸腹部位手术的专用第一器械：柳叶刀划开切口后，按住左键把拉钩拖过切口撑开术区，显露植入区域，随后进入护甲块推移（固定夹）阶段。'
    source: '据 TestMod.cs:16184-16188、InstrumentProfiles.cs:22-26'
  - type: 'use'
    text: '开台前要放进准备区；系统在同名器械里按「污染最低、耐久最高」自动挑一件，缺可用件时以「准备区缺少可用器械：拉钩」拦下，胸腹手术开不了。'
    source: '据 TestMod.cs:11794-11813、11826-11846、18445-18452'
  - type: 'limit'
    text: '可重复使用：满耐久 8，每台手术无论做几个部位都只扣 1 点；手术没做完就中断则不扣耐久。每次接触术区污染 +8，使用前污染达到 25 会在评估里记一条扣分，需在器械消毒盒里配灭菌芯清理。'
    source: '据 TestMod.cs:5803-5826、5989-6009、6036-6039、6071-6084、8198-8204'
sources:
  - source: '维克托夜间诊所'
    detail: '开展医疗业务后在维克托货架购买，150 C，归「医疗器械」档；需完成收徒后才会摆上货架，买走约半秒补回。(据 ViktorShopCatalog.cs:50、TestMod.cs:15398-15411、17184-17192、17244-17288)'
related:
  - 'dsc_test_supply_deep_anchor'
  - 'dsc_clinic_manual_torso'
  - 'dsc_test_supply_universal'
  - 'dsc_test_supply_sterile'
notes: '150 C、占 2×2、品类 MEDICAL；耐久 8、每台手术 1 点、可复用但会累积污染（据 TestMod.cs:5803、8785-8803、19631、ViktorShopCatalog.cs:50）。'
---
