---
item_id: 'dsc_clinic_forge_book'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '双击翻阅：五页分别是基础、进阶、神经系统、助焊剂和加工炉操作，前几页列出九种义体的材料数量与成品图标，助焊剂页给各档成色表，操作页是六步流程。'
    source: '据 TestMod.cs:6918-6923、7334-7406'
  - type: 'process'
    text: '也能塞进加工炉的配方手册槽（和义体金刚手册共用一格），机器面板会照着本页显示配方与材料，方便边放料边核对；它本身不参与锻造消耗。'
    source: '据 TestMod.cs:7491、7527'
  - type: 'limit'
    text: '手术进行中翻不开，必须处于非手术状态；双击或点用都只会开书页，不会变成可锻造的成品。'
    source: '据 TestMod.cs:6918-6919、15558-15562'
sources:
  - source: '维克托夜间诊所（首买原胚附赠）'
    detail: '在维克托那里买下第一枚原胚（任何 dsc_clinic_mold_ 开头的一枚）后，下一次检查会把配方册放进原库存；库存放不下就保持待发，腾出位置再给，不会重复发第二本。(据 TestMod.cs:17427-17430、6927-6951)'
related:
  - 'dsc_clinic_implant_forge_v2'
  - 'dsc_clinic_manual_titan'
  - 'dsc_clinic_mold_skin'
  - 'dsc_clinic_mold_neural'
  - 'dsc_clinic_flux_blackmarket'
notes: '标价 0、占 2×2；物主价值为 0，落到交易界面时会被回填成 200 C；配方册只在第一次买原胚时送一本，丢掉不会补发（据 TestMod.cs:6917、8801-8805、6939-6943）。'
---
