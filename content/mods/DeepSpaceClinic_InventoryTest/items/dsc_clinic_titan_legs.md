---
item_id: 'dsc_clinic_titan_legs'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '第三台做双腿，一次完成，术区选腿部；走强化肌腱的腿部术式，难度固定 2、限时 60 秒。'
    source: '据 TestMod.cs:16733-16760、SurgerySession.cs:471-474、489-494'
  - type: 'use'
    text: '腿部台没有截肢和肩部对接，重点在肌腱接口：按形状配对公头母头，指针进入有效区时按键校正张力，再连下一根。'
    source: '据 SurgerySession.cs:471-474、496-501、174-176'
  - type: 'limit'
    text: '四件必须同时在准备区，并凑齐 11 件器械（碘伏、洞巾、手术电锯、固定钉、针线、纱布、柳叶刀、肌腱钳、张力计、神经探针、神经接线笔）。'
    source: '据 TestMod.cs:16703-16710'
  - type: 'craft'
    text: '加工炉一次锻出全套四件；本件按材料总值的 15% 回填价值。'
    source: '据 TestMod.cs:16501-16570、ClinicPricing.cs:61-74'
sources:
  - source: '义体加工炉（荒坂配方）'
    detail: '与义体金刚总成同一炉产出：原胚 + 12 金属锭、4 稀有矿石、3 稀有电子元件、1 超科技电子元件 + 外星科技助焊剂；出货口要能放下四个 3×3。(据 TestMod.cs:16501-16590、16490-16498、AdamFinale.cs:19-25)'
related:
  - 'dsc_clinic_titan_full'
  - 'dsc_clinic_titan_arms'
  - 'dsc_clinic_titan_spine'
  - 'dsc_clinic_mold_titan'
  - 'dsc_clinic_manual_titan'
  - 'dsc_test_implant_tendons'
notes: '占 3×3、不可堆叠、品质 5、违禁品；价值按材料总值的 15% 回填（据 TestMod.cs:16613-16630、16555-16570）。'
---
