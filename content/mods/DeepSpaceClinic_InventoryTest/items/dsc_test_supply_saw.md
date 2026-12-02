---
item_id: 'dsc_test_supply_saw'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '开台前拖进准备区，手术里系统自动选中它：大猩猩手臂、螳螂刀和义体金刚都要先用它切肩。按住左键沿肩关节的弧线来回拖动，切到 32 段里的 26 段、累计接触 0.35 秒以上，整条手臂才会切离。'
    source: '据 TestMod.cs:16125、16140、16135、ShoulderReplacement.cs:176-202、SurgerySession.cs:120、ClinicPricing.cs:159-166'
  - type: 'use'
    text: '切离后阶段自动换成固定钉，接线、就位、固定都在断面上继续；义体金刚做完左肩会在右肩重新要求碘伏和洞巾，再锯一次，所以同一台义体金刚手术要用它两次。'
    source: '据 TestMod.cs:16125-16128、16141-16145'
  - type: 'limit'
    text: '可复用：满耐久 8，同一台手术只扣 1 点，手术没做完就中断则不扣。每次接触术区污染 +8，使用前污染达到 25 会在评估里记一条并扣分，要放进器械消毒盒配灭菌芯清理；耐久归零后自动从库存移除。'
    source: '据 TestMod.cs:5803-5826、5989-6009、6036-6039、6100-6125、8198-8206'
sources:
  - source: '维克托夜间诊所'
    detail: '开展医疗业务并完成收徒后，维克托货架才会摆出，220 C，归「医疗器械」档；买走约半秒补回同一件。(据 ViktorShopCatalog.cs:39、TestMod.cs:15398-15411、17184-17217、17242-17288)'
  - source: '备料页领取手术电锯'
    detail: '备料页底部的领取按钮直接往原库存放 1 把，要求有 2×2 空位，并提示找青绿色锯形图标拖进准备区；这是测试发放，可反复领。(据 TestMod.cs:19928-19936、20111-20114)'
  - source: '备料页放入基础试用品'
    detail: '同一页的「放入基础试用品」也会补齐库存里缺的手术电锯，逐件要求 2×2 空位，库存放不下就停下。(据 TestMod.cs:19905-19926、20103-20110)'
related:
  - 'dsc_test_supply_fixing'
  - 'dsc_test_implant_gorilla'
  - 'dsc_clinic_manual_gorilla'
  - 'dsc_clinic_titan_arms'
notes: '220 C、占 2×2、品类 MEDICAL；耐久 8、每台手术 1 点、可复用并累积污染；只用于肩部置换，普通部位切开用柳叶刀（据 TestMod.cs:5803、8785-8803、19611-19637、ViktorShopCatalog.cs:39）。'
---
