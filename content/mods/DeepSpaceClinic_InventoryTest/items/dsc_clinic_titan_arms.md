---
item_id: 'dsc_clinic_titan_arms'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '第一台切左臂、第二台切右臂，两次都用同一件组件，四台结束前不能丢；每次术区选「肩关节／整臂」。'
    source: '据 TestMod.cs:16733-16755'
  - type: 'use'
    text: '装臂走截肢重建：手术电锯沿肩部切割线把 32 段锯到 0.03 深度，拖义体臂贴合后选固定钉点击肩接口，再用接线环节把三路信号配平到目标总和。'
    source: '据 TestMod.cs:18399-18434、14832-14925、SurgerySession.cs:496-501'
  - type: 'limit'
    text: '四件必须同时在准备区，并凑齐 11 件器械（碘伏、洞巾、手术电锯、固定钉、针线、纱布、柳叶刀、肌腱钳、张力计、神经探针、神经接线笔）；难度固定 2，单台限时 40 秒。'
    source: '据 TestMod.cs:16703-16710、SurgerySession.cs:489-494'
  - type: 'craft'
    text: '加工炉一次锻出全套四件；本件按材料总值的 20% 回填价值，实际数值随消耗的材料单价浮动。'
    source: '据 TestMod.cs:16501-16570、ClinicPricing.cs:61-74'
sources:
  - source: '义体加工炉（荒坂配方）'
    detail: '与义体金刚总成同一炉产出：原胚 + 12 金属锭、4 稀有矿石、3 稀有电子元件、1 超科技电子元件 + 外星科技助焊剂；出货口要能放下四个 3×3，否则不扣材料。(据 TestMod.cs:16501-16590、16490-16498、AdamFinale.cs:19-25)'
related:
  - 'dsc_clinic_titan_full'
  - 'dsc_clinic_titan_legs'
  - 'dsc_clinic_titan_spine'
  - 'dsc_clinic_mold_titan'
  - 'dsc_clinic_manual_titan'
  - 'dsc_test_implant_gorilla'
notes: '占 3×3、不可堆叠、品质 5、违禁品；价值按材料总值的 20% 回填（据 TestMod.cs:16613-16630、16555-16570）。'
---
