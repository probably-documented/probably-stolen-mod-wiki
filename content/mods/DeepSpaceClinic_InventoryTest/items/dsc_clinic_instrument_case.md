---
item_id: 'dsc_clinic_instrument_case'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '双击开盒：内部 18×18，只接受 dsc_test_supply_ 开头的手术器械，义体、原胚、手册、助焊剂都放不进去；盒子自身占 2×2，价值 90。'
    source: '据 TestMod.cs:5832-5842、7831-7835'
  - type: 'drag-target'
    text: '整盒拖进准备区：开台前把盒子和要用的器械一起放好，开台瞬间准备区连同所有已放入的容器一起上锁并隐藏，术中开不了盒，手术结束才解锁。'
    source: '据 TestMod.cs:5934-5952、18450-18458'
  - type: 'use'
    text: '盒内的器械就是手术小游戏自动取用的那一批；同一台手术每件器械扣 1 点耐久，结束统一结算，耗尽自动移除，手术没做完则不收费也不扣耐久。'
    source: '据 TestMod.cs:20128、5803-5821'
sources:
  - source: '维克托夜间诊所'
    detail: '开展医疗业务后在维克托货架上买，90 C，属「医疗器械」档；还没被收徒时也能买到，买走约半秒补回货架。(据 ViktorShopCatalog.cs:59、TestMod.cs:15398-15410、17242-17288)'
  - source: '实习医生开局'
    detail: '以实习医生开局时直接发放一只已装好器械的医疗箱，盒内有检测仪、柳叶刀、镊子、针线组合、器械消毒盒、灭菌芯、洞巾、碘伏、纱布 9 件，只发一次。(据 TestMod.cs:8597-8637)'
  - source: '医疗业务引导'
    detail: '走普通开局时，医疗业务开场事件把医疗箱作为「医疗箱与基础器械」发到原库存，并同时给出执业医师资格证和清创手册。(据 TestMod.cs:3283、8615-8636)'
related:
  - 'dsc_test_supply_scan'
  - 'dsc_test_supply_basic'
  - 'dsc_test_supply_closure'
  - 'dsc_clinic_implant_forge_v2'
  - 'dsc_clinic_manual_wound'
notes: '90 C、占 2×2、品类 MEDICAL 加 STORAGE；内部固定 18×18，旧存档打开时会扩展到至少 18×18 并重新套上器械过滤；器械耐久沿用原生存档（据 TestMod.cs:5841、7837-7867、ViktorShopCatalog.cs:59）。'
---
