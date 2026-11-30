---
item_id: 'dsc_clinic_mold_eyes'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'process'
    text: '放进义体加工炉的原胚槽，配普通电子元件×2 加废金属×1 进材料口；助焊剂可空着，装电池后点锻造。原胚不消耗，材料与普通助焊剂扣掉（外星科技助焊剂除外），成品从出货口出；原胚本身不能植入，只能反复当模具用。'
    source: '据 BasicForge.cs:86-89、113-117、346-355、TestMod.cs:6727-6810'
  - type: 'learn'
    text: '留空助焊剂必出「路边捡的」，外星科技助焊剂必出「军用级」，其余档位按 80% 加模组加成的概率出高档；成色再换成 40–100% 的加工纯度写进成品，决定手术难度与术后风险。'
    source: '据 BasicForge.cs:139-197、TestMod.cs:6840-6850'
  - type: 'order'
    text: '维克托夜间诊所 500 C，属「义体原胚」档；要先收徒，且医疗声望到 40（练手 2 级）才解锁，买走约半秒补回一枚。'
    source: '据 ViktorShopCatalog.cs:66、78、MedicalLedger.cs:78-110、TestMod.cs:15388-15401'
sources:
  - source: '维克托夜间诊所'
    detail: '医疗声望 40 后在货架花 500 C 买，属第二档原胚；同一排还有义眼手术手册 200 C。(据 ViktorShopCatalog.cs:66、78、95、MedicalLedger.cs:91-110)'
  - source: '首次购买原胚附赠'
    detail: '第一次买走任意一本 dsc_clinic_mold_ 原胚，维克托会补送一本义体锻造配方手册；已有那本书就只记标记不再发。(据 TestMod.cs:17427-17430、6927-6948)'
related:
  - 'dsc_test_implant_eyes'
  - 'dsc_clinic_manual_eyes'
  - 'dsc_clinic_mold_skin'
  - 'dsc_clinic_flux_blackmarket'
notes: '500 C、占 2×2，可反复使用；原胚本身不能植入，价格在读取存档时会按货架目录重写为 500（据 TestMod.cs:6662-6666、ViktorShopCatalog.cs:66、TestMod.cs:15549-15554）。'
---
