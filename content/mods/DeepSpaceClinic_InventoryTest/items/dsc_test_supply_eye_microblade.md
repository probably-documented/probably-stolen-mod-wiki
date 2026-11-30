---
item_id: 'dsc_test_supply_eye_microblade'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '眼部义体手术的专用切开器械：按住左键沿眼睑轮廓划一圈，形成闭合切口；接下来改用镊子取出眼球，装入义眼后进入光学校准。'
    source: '据 TestMod.cs:16149-16155、SurgerySession.cs:124-129、503-508'
  - type: 'use'
    text: '开台前必须放进准备区，系统按「污染最低、耐久最高」自动选件；眼部手术的 RequiredTools[2] 被固定成眼科刀，缺可用件就开不了台。'
    source: '据 TestMod.cs:11794-11813、11826-11846、SurgerySession.cs:503-508'
  - type: 'limit'
    text: '可重复使用：满耐久 8，每台手术只扣 1 点，中断不扣；每次使用污染 +8，使用前污染达到 25 会在评估里扣分，需用器械消毒盒配灭菌芯清理。'
    source: '据 TestMod.cs:5803-5826、5989-6009、6036-6039、6071-6084、8198-8204'
sources:
  - source: '维克托夜间诊所'
    detail: '开展医疗业务后在维克托货架购买，160 C，归「医疗器械」档；未完成收徒时货架上不会摆出，收徒后才出现，买走约半秒补回。(据 ViktorShopCatalog.cs:48、TestMod.cs:15398-15411、17184-17192、17244-17288)'
related:
  - 'dsc_test_supply_optical_align'
  - 'dsc_test_supply_micro_forceps'
  - 'dsc_test_implant_eyes'
  - 'dsc_clinic_manual_eyes'
  - 'dsc_test_supply_universal'
notes: '160 C、占 2×2、品类 MEDICAL；耐久 8、每台手术 1 点、可复用并累积污染；缺件时可用 5000 C 的万能手术器械顶替任意器械（据 TestMod.cs:5803、11815-11822、8785-8803、19631、ViktorShopCatalog.cs:48）。'
---
