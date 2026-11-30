---
item_id: 'dsc_test_supply_interface_crimper'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '手部义体手术的第二阶段器械：镊子拖过掌部切口显露接口后进入准星校准，用 WASD 或方向键移动准星，让它持续留在移动的目标环内，采样完成才继续。'
    source: '据 TestMod.cs:16175-16177、InstrumentProfiles.cs:30-34'
  - type: 'use'
    text: '全部采样结束后自动进入缝合，不需要再手动更换器械；开台前要把它放进准备区，手部手术的第二器械固定是接线钳。'
    source: '据 TestMod.cs:16177、11826-11846、SurgerySession.cs:126-129'
  - type: 'limit'
    text: '可重复使用：满耐久 8，每台手术只扣 1 点，中断不扣；每次接触术区污染 +8，使用前污染达到 25 会在评估里扣分，须在器械消毒盒里配灭菌芯清理。'
    source: '据 TestMod.cs:5803-5826、5989-6009、6036-6039、6071-6084、8198-8204'
sources:
  - source: '维克托夜间诊所'
    detail: '开展医疗业务后在维克托货架购买，160 C，归「医疗器械」档；需完成收徒后才摆上货架，买走约半秒补回。(据 ViktorShopCatalog.cs:57、TestMod.cs:15398-15411、17184-17192、17244-17288)'
related:
  - 'dsc_test_supply_micro_forceps'
  - 'dsc_test_supply_tension_gauge'
  - 'dsc_test_implant_hands'
  - 'dsc_clinic_manual_hands'
  - 'dsc_test_supply_universal'
notes: '160 C、占 2×2、品类 MEDICAL；耐久 8、每台手术 1 点、可复用并累积污染；只服务于手部接口压接（据 TestMod.cs:5803、8785-8803、19631、ViktorShopCatalog.cs:57）。'
---
