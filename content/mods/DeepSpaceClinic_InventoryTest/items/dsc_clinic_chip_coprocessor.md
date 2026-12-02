---
item_id: 'dsc_clinic_chip_coprocessor'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '当成成品义体装进准备区：接诊到有脑机需求的病人、用检测仪扫过之后，在术区点「后颈／枕骨」，芯片等级必须与病人的需求一致，手术完成时消耗一枚。成功且没有 AI 占用时，神经承受负荷被压到不超过 50；术中出错或污染会另加术后风险。'
    source: '据 TestMod.cs:18359-18377、2884-2912、2928-2936、BrainInterfaceCourse.cs:23-33'
  - type: 'sell'
    text: '可以直接卖给来店顾客：成色标签写「标准」，报价按加工成本 2000 加 50 C 计；顾客会核对标签，对不上就按真实成色压价。'
    source: '据 TestMod.cs:8415-8451、ClinicPricing.cs:56-59'
  - type: 'limit'
    text: '九种义体的配方表里没有它，加工炉也锻造不出来；唯一来源是芯片破解器掷出的等级 1，而等级 1 只有医疗声望到 100 才有概率。'
    source: '据 BasicForge.cs:23、BrainChipAcquisition.cs:19-34、68-78'
sources:
  - source: '芯片破解器'
    detail: '把加密芯片原胚放进破解器原胚槽再点破解，等级在放入时掷出：医疗声望 100–149 出协处理接口 35%，150–199 出 40%，200 以上出 35%，低于 100 只会出基础接口。(据 BrainChipAcquisition.cs:19-34、TestMod.cs:2525-2537)'
related:
  - 'dsc_clinic_chip_decoder'
  - 'dsc_clinic_chip_military'
  - 'dsc_test_implant_brain'
  - 'dsc_clinic_mold_brain'
  - 'dsc_clinic_manual_brain'
notes: '占 2×2、标价 2050 C（锻造成本 2000 加 50）；成色固定「标准」、纯度 80%，手术难度按这一档算「困难」；2 级以上才进违禁品，这枚不算（据 TestMod.cs:2615-2641、ClinicPricing.cs:47-54、BasicForge.cs:227-246）。'
---
