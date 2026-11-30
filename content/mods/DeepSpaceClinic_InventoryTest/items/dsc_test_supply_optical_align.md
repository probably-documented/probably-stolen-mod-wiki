---
item_id: 'dsc_test_supply_optical_align'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '眼部义体手术的第二阶段器械：把义眼拖进眼窝、接头就位后进入光学校准，先转动反射镜，第一次发光开始 90 秒倒计时，按回车或空格发光并照亮所有目标。'
    source: '据 TestMod.cs:16153-16155、SurgerySession.cs:503-508'
  - type: 'use'
    text: '光路不通时可以继续转镜重试，不必重开手术；全部目标校准完成后自动进入缝合，准备区里缺这件可用器械就无法开眼手术。'
    source: '据 TestMod.cs:16155、11826-11846'
  - type: 'limit'
    text: '可重复使用：满耐久 8，每台手术只扣 1 点，中断不扣；每次使用污染 +8，用前污染达到 25 会在评估里扣分，需用器械消毒盒配灭菌芯清理。'
    source: '据 TestMod.cs:5803-5826、5989-6009、6036-6039、6071-6084、8198-8204'
sources:
  - source: '维克托夜间诊所'
    detail: '开展医疗业务后在维克托货架购买，240 C，归「医疗器械」档；需完成收徒后才摆上货架，买走约半秒补回。(据 ViktorShopCatalog.cs:53、TestMod.cs:15398-15411、17184-17192、17244-17288)'
related:
  - 'dsc_test_supply_eye_microblade'
  - 'dsc_test_supply_micro_forceps'
  - 'dsc_test_implant_eyes'
  - 'dsc_clinic_manual_eyes'
  - 'dsc_test_supply_universal'
notes: '240 C、占 2×2、品类 MEDICAL；耐久 8、每台手术 1 点、可复用并累积污染；校准限时 90 秒，从第一次发光起算（据 TestMod.cs:5803、8785-8803、19631、ViktorShopCatalog.cs:53、SurgerySession.cs:503-508）。'
---
