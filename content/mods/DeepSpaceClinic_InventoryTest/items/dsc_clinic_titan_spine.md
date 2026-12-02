---
item_id: 'dsc_clinic_titan_spine'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '第四台，术区选背部／脊柱；先显露并接入整套义体，再走脊柱信号和最终同步，这一步做完四件一起消耗。'
    source: '据 TestMod.cs:16733-16760、16806-16856'
  - type: 'limit'
    text: '脊柱台的无菌判定最严：洞巾已铺、切口清洁覆盖 ≥76%、使用前污染为 0 才算严格无菌，否则塌陷概率 60% 起、精神损失 35 起。'
    source: '据 TestMod.cs:6046-6047、SpinalSterility.cs:13-19'
  - type: 'limit'
    text: '四件必须同时在准备区，并凑齐 11 件器械（碘伏、洞巾、手术电锯、固定钉、针线、纱布、柳叶刀、肌腱钳、张力计、神经探针、神经接线笔）；难度固定 2、限时 160 秒。'
    source: '据 TestMod.cs:16703-16710、SurgerySession.cs:489-494'
  - type: 'craft'
    text: '加工炉一次锻出全套四件；本件按材料总值的 15% 回填价值。'
    source: '据 TestMod.cs:16501-16570、ClinicPricing.cs:61-74'
sources:
  - source: '义体加工炉（荒坂配方）'
    detail: '与义体金刚总成同一炉产出：原胚 + 12 金属锭、4 稀有矿石、3 稀有电子元件、1 超科技电子元件 + 外星科技助焊剂；原胚与外星助焊剂不消耗。(据 TestMod.cs:16501-16590、16490-16498、AdamFinale.cs:19-25)'
related:
  - 'dsc_clinic_titan_full'
  - 'dsc_clinic_titan_arms'
  - 'dsc_clinic_titan_legs'
  - 'dsc_clinic_manual_titan'
  - 'dsc_clinic_mold_titan'
  - 'dsc_test_implant_sandevistan'
notes: '占 3×3、不可堆叠、品质 5、违禁品；价值按材料总值的 15% 回填；脊柱台的严格无菌条件不满足时不阻止开台，但把塌陷与精神损失变成随机事件（据 TestMod.cs:16613-16630、6046-6047、16555-16570）。'
---
