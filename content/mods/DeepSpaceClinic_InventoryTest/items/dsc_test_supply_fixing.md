---
item_id: 'dsc_test_supply_fixing'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '手臂皮下护甲等以手臂为术区的手术，第二阶段的默认器械：切开后进入护甲块推移，用 WASD 或方向键把所有护甲块推到对应终点，避开障碍；只有胸腹部位会换成固定夹做同一套推移。'
    source: '据 TestMod.cs:16188、19130-19148、InstrumentProfiles.cs:5-9'
  - type: 'use'
    text: '大猩猩手臂／螳螂刀的整臂置换：把义体接头拖到肩部断面，点左侧数字再点右侧符号接线，三组接好后总数须恰好等于目标；接错可拔线或按退格，时限简单 60 秒、困难 50 秒、专家 40 秒。'
    source: '据 TestMod.cs:16141-16144、11841-11844'
  - type: 'use'
    text: '接线完成等义体自动就位，最后用固定钉点击肩部接口完成固定，固定完才结算；义体金刚的左右机械臂也要重复这套接线加固定。'
    source: '据 TestMod.cs:16125-16127、16144-16145、16703-16708'
  - type: 'limit'
    text: '可重复使用：满耐久 8，每台手术只扣 1 点；固定钉本身没有一次性的钉数限制，费用只体现在 110 C 的购入价和每台的 1 点耐久。'
    source: '据 TestMod.cs:5803-5826、5989-6009'
sources:
  - source: '维克托夜间诊所'
    detail: '开展医疗业务后在维克托货架购买，110 C，归「医疗器械」档；需完成收徒后才摆上货架，买走约半秒补回。(据 ViktorShopCatalog.cs:45、TestMod.cs:15398-15411、17184-17192、17244-17288)'
related:
  - 'dsc_test_supply_saw'
  - 'dsc_test_supply_deep_anchor'
  - 'dsc_test_implant_gorilla'
  - 'dsc_clinic_manual_gorilla'
  - 'dsc_test_supply_universal'
notes: '110 C、占 2×2、品类 MEDICAL；耐久 8、每台手术 1 点；可复用并累积污染，缺件时万能手术器械可顶替（据 TestMod.cs:5803、11815-11822、8785-8803、19631、ViktorShopCatalog.cs:45）。'
---
