---
item_id: 'dsc_clinic_manual_skin'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '照手册做手臂皮下护甲：碘伏擦到 76%、铺洞巾，柳叶刀沿术区中线切开，换固定钉把每块护甲推到对应终点并绕开障碍，再缝合、盖纱布。这套填装固定 35 秒，不随难度加减。'
    source: '据 TestMod.cs:16119-16120、16148-16150、16187-16193、SurgerySession.cs:480-497'
  - type: 'learn'
    text: '材料页把要备的东西排成两行：消毒、铺巾、柳叶刀、固定钉、缝线、纱布、麻醉品，外加一件皮下护甲成品；末页提醒用过的器械先灭菌、看清剩余耐久。'
    source: '据 TestMod.cs:15626-15650、15892-15919'
  - type: 'order'
    text: '维克托夜间诊所 200 C，属「手术手册」档，和九种义体手册一起上架；前提是已经答应做他的助理，未收徒时货架只放医疗箱、资格证、清创手册和基础用品。'
    source: '据 ViktorShopCatalog.cs:95、TestMod.cs:15388-15401'
sources:
  - source: '维克托夜间诊所'
    detail: '收徒后在货架用 200 C 买，买走约半秒补回一本，等同不限量；同一排还有皮下护甲原胚，售价 300 C。(据 ViktorShopCatalog.cs:65、78、95、TestMod.cs:17242-17249)'
  - source: '诊所测试台补发'
    detail: '没走商店也可以在测试台点「领取测试手册与收纳盒」，补发名单里包含这一本；已持有的不会再给。(据 TestMod.cs:5907-5924、20115-20118)'
related:
  - 'dsc_clinic_mold_skin'
  - 'dsc_test_implant_skin'
  - 'dsc_test_supply_fixing'
  - 'dsc_clinic_manual_torso'
notes: '占 2×2、标价 200（维克托同价）；对应原胚 300 C，配方是废金属×2 加杂物×1（据 TestMod.cs:5864、BasicForge.cs:43-48、74-77、ViktorShopCatalog.cs:95）。'
---
