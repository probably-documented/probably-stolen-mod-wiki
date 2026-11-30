---
item_id: 'dsc_clinic_material_box'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'process'
    text: '放进自己的库存后双击：第一次打开就按医疗声望掷出 3–4 个义体配方，写进盲盒的存档标签，再把这些配方的基础配料合并发放（废金属、导线、普通电子元件、报废模组、金属锭、枪械零件、打印塑料、杂物、稀有电子元件）；关掉或读档后再开，结果不变。'
    source: '据 TestMod.cs:7041-7048、BasicForge.cs:37-44、61-124、330-344'
  - type: 'limit'
    text: '开盒前过三道检查：盒子在自己库存、当前不在手术、盒子没被交易锁定；材料放不下整包时一件都不发、盒子保留，腾出空间后重来即可。'
    source: '据 TestMod.cs:7024-7040、7120-7140'
  - type: 'order'
    text: '维克托夜间诊所 500 C，属「医疗器械」档；没答应收徒时货架不放它。'
    source: '据 ViktorShopCatalog.cs:86、TestMod.cs:15388-15401'
sources:
  - source: '维克托夜间诊所'
    detail: '收徒后在货架用 500 C 买，买走约半秒补回一个；盒子里开出的材料不锁定来源，也不保证对应已买的原胚。(据 ViktorShopCatalog.cs:86、TestMod.cs:17242-17249、6958)'
related:
  - 'dsc_clinic_mold_skin'
  - 'dsc_clinic_mold_eyes'
  - 'dsc_clinic_forge_book'
  - 'dsc_clinic_implant_forge_v2'
notes: '500 C、占 2×2，品类 MEDICAL；开出材料的高阶权重随医疗声望上升，0–19 为 70／25／5，100 以上为 10／35／55（据 TestMod.cs:6955-6958、MedicalLedger.cs:10、113-134）。'
---
