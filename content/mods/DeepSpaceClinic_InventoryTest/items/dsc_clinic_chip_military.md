---
item_id: 'dsc_clinic_chip_military'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '接诊到要军用接口的病人、扫描之后放进准备区，术区选「后颈／枕骨」植入；芯片等级必须和病人需求对上，手术完成时消耗一枚。成功且无 AI 占用时神经负荷压到不超过 30，比协处理接口低一档，但成色仍是「标准」，手术难度不会更高。'
    source: '据 TestMod.cs:18359-18377、2884-2912、2928-2936、2615-2633、BrainInterfaceCourse.cs:23-33'
  - type: 'sell'
    text: '当违禁品处理：2 级芯片初始化时就带违禁标记，卖给顾客或放在店里被查都按违禁品算；想脱手只能照真实成色谈价，标签写了「标准」也一样。'
    source: '据 TestMod.cs:2636-2641、8451-8459'
  - type: 'limit'
    text: '破解概率到 150 点医疗声望才出现：150–199 是 20%，200 以上 25%；100–149 完全掷不出来，也没有别的购买渠道。'
    source: '据 BrainChipAcquisition.cs:19-34'
sources:
  - source: '芯片破解器'
    detail: '加密芯片原胚放进破解器点破解，按医疗声望掷等级；军用脑机接口是等级 2，只有 150 点以上才有概率，出货口收到后再植入给对应需求的病人。(据 BrainChipAcquisition.cs:19-34、TestMod.cs:2510-2548)'
related:
  - 'dsc_clinic_chip_coprocessor'
  - 'dsc_clinic_chip_relic'
  - 'dsc_clinic_chip_decoder'
  - 'dsc_clinic_mold_brain'
  - 'dsc_test_implant_brain'
notes: '占 2×2、标价 2050 C（锻造成本 2000 加 50）；成色「标准」、纯度 80%；2 级开头就算违禁品，手术收入会记罪证（据 TestMod.cs:2615-2641、BasicForge.cs:227-246）。'
---
