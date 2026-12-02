---
item_id: 'dsc_clinic_manual_tendons'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '照手册做腿部强化肌腱：柳叶刀沿中线切开后换肌腱钳，点切口或拖过去显露连接处，先点左侧公头再点形状相同的右侧母头（图案旋转过仍算同一接口），每连对一根出现张力条，指针进绿区时按空格或回车校正，全部校正完再缝合、盖纱布。'
    source: '据 TestMod.cs:16148-16150、16168-16173、16192-16193'
  - type: 'learn'
    text: '张力条绿区宽度固定为全程的 22%，指针往返速度按难度是 0.5／0.8／1.6；没进绿区点校正不算数，也不能跳过当前这根先连下一根。'
    source: '据 TendonConnection.cs:51-60、93-104'
  - type: 'order'
    text: '维克托夜间诊所 200 C，属「手术手册」档，要先收徒才上架；对应的强化肌腱原胚另售 300 C。'
    source: '据 ViktorShopCatalog.cs:73、78、95、TestMod.cs:15388-15401'
sources:
  - source: '维克托夜间诊所'
    detail: '收徒后在货架用 200 C 买，买走约半秒补回一本；原胚与手册分两行摆。(据 ViktorShopCatalog.cs:78、95、TestMod.cs:17242-17249)'
  - source: '诊所测试台补发'
    detail: '测试台的「领取测试手册与收纳盒」会补齐包括这本在内的义体手术手册，只补没有的。(据 TestMod.cs:5907-5924、20115-20118)'
related:
  - 'dsc_clinic_mold_tendons'
  - 'dsc_test_implant_tendons'
  - 'dsc_test_supply_tension_gauge'
  - 'dsc_test_supply_tendon_clamp'
notes: '占 2×2、标价 200；腿部手术固定 60 秒，不按简单／困难／专家分档；强化肌腱原胚 300 C，配方是导线×2 加打印塑料×1（据 TestMod.cs:5864、SurgerySession.cs:490-494、BasicForge.cs:82-85、ViktorShopCatalog.cs:95）。'
---
