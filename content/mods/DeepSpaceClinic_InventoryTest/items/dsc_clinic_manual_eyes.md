---
item_id: 'dsc_clinic_manual_eyes'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'learn'
    text: '双击翻页：材料页列出 7 件器械（碘伏、洞巾、眼科刀、光学校准仪、针线组合、纱布、镊子）、基础歧路司义眼和麻醉品；后面按划眼睑、取眼球、装义眼、光学校准、缝眼周、盖纱布分步。'
    source: '据 TestMod.cs:15892-15919、16149-16156'
  - type: 'process'
    text: '光学校准：义眼拖进眼窝就位后进校准，先转反射镜，第一次发光起 90 秒倒计时；按回车或空格打光，把所有目标都照到才算完成，光路被挡时可以边试边转镜，校准完才进缝合。'
    source: '据 TestMod.cs:16153-16155'
  - type: 'limit'
    text: '术中打不开：手册只在手术未开始时可以激活，准备区右侧 10×10 会把持有的手册镜像列出来（最多 16 本），只能读，不能放进也不能取走。'
    source: '据 TestMod.cs:5868-5869、11048-11099'
sources:
  - source: '维克托夜间诊所'
    detail: '收徒后补进「手术手册」档，200 C；买走约半秒补回货架。未收徒时只上架清创手册、医疗箱、资格证和九种入门器械。(据 TestMod.cs:15398-15410、17242-17288、ViktorShopCatalog.cs:19、88、95)'
  - source: '测试台领取'
    detail: '接诊页的「领取测试手册与收纳盒」一次补齐 10 本义体手册、胸腹手册和医疗箱，只用于专用测试存档。(据 TestMod.cs:5907-5925、20115-20118)'
related:
  - 'dsc_test_implant_eyes'
  - 'dsc_clinic_mold_eyes'
  - 'dsc_clinic_manual_hands'
  - 'dsc_clinic_instrument_case'
notes: '200 C、占 2×2、品类 MEDICAL；读过不消耗，也不能当别的材料；义眼原胚 500 C、成型标准价 500 C；成色 4 级及以上算违禁品（据 TestMod.cs:5864、19631、ViktorShopCatalog.cs:66、78、BasicForge.cs:43-59、227-246）。'
---
