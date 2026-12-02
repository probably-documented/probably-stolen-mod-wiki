---
item_id: 'dsc_clinic_manual_sandevistan'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '照手册做脊柱斯安威斯坦：柳叶刀沿脊柱左右各划一道纵切口，神经探针在两切口之间拖出整段脊椎，点露出的接口接入义体进接线板，用 WASD 或方向键把信号送到每块板的出口，全部接通后缝合、盖纱布。'
    source: '据 TestMod.cs:16148-16150、16157-16163、16192-16193'
  - type: 'learn'
    text: '接线板允许提前三格输入转向；撞板后重新接入义体只重试当前板，前面已完成的板保留，不需要从头再来。'
    source: '据 NeuralSnake.cs:343、TestMod.cs:16162'
  - type: 'limit'
    text: '这是脊柱手术，材料页单独写「须严格无菌」：先灭菌器械，再准备消毒与铺巾；术中不能翻页，末页给的麻醉建议是困难 ≥85%、专家 ≥95%。'
    source: '据 TestMod.cs:15918-15919、15837-15852、5868-5869'
  - type: 'order'
    text: '维克托夜间诊所 200 C，属「手术手册」档，先收徒才上架；原胚另售 2000 C，属于高阶原胚，医疗声望到 60（练手 3 级）才解锁。'
    source: '据 ViktorShopCatalog.cs:78、95、MedicalLedger.cs:78-110、TestMod.cs:15388-15401'
sources:
  - source: '维克托夜间诊所'
    detail: '收徒后在货架用 200 C 买，买走约半秒补回；斯安威斯坦原胚与手册分两行，原胚要医疗声望 60 才会出现。(据 ViktorShopCatalog.cs:78、95、MedicalLedger.cs:91-110、TestMod.cs:17242-17249)'
  - source: '诊所测试台补发'
    detail: '测试台的「领取测试手册与收纳盒」会补齐这本，只补还没有的；它和原胚、助焊剂不是同一条获取路径。(据 TestMod.cs:5907-5924、20115-20118)'
related:
  - 'dsc_clinic_mold_sandevistan'
  - 'dsc_test_implant_sandevistan'
  - 'dsc_test_supply_neural_link'
  - 'dsc_test_supply_neural_probe'
notes: '占 2×2、标价 200；脊柱手术时限在通用值上翻倍；原胚 2000 C，配方是金属锭×3 加稀有电子元件×1（据 TestMod.cs:5864、SurgerySession.cs:486-492、BasicForge.cs:107-117、ViktorShopCatalog.cs:78）。'
---
