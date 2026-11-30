---
item_id: 'dsc_clinic_manual_gorilla'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'learn'
    text: '双击翻页：这本只带 4 件器械——碘伏、洞巾、手术电锯、固定钉，另加大猩猩手臂本体和麻醉品；材料页明确写麻醉品真实纯度须达 90%，没有缝线和纱布，收尾靠固定钉。'
    source: '据 TestMod.cs:15625-15630、15892-15919、15898'
  - type: 'process'
    text: '整臂替换：电锯沿肩关节按住拖动，直到整条手臂切离；把义体接头拖到肩部断面，点左侧数字再点右侧符号接三组线，总数必须恰好等于目标（10 套题都有解，简单 60 秒、困难 50 秒、专家 40 秒，接错可拔线或按退格）；接完等义体自动就位，再用固定钉点肩部固定。'
    source: '据 TestMod.cs:16140-16146'
  - type: 'limit'
    text: '开台前麻醉必须过关：大猩猩手臂走截肢流程，真实麻醉纯度不到 90% 时手术无法开始，纯度按真实成分算，改标签没用。'
    source: '据 ArmReplacementRules.cs:7-38、TestMod.cs:1533-1538、15834-15838'
sources:
  - source: '维克托夜间诊所'
    detail: '收徒后 200 C 上架「手术手册」档，买走约半秒补回货架；配套的大猩猩手臂原胚 1000 C、成型义体 1000 C 也在同一个货架。(据 TestMod.cs:15398-15410、ViktorShopCatalog.cs:71、78、95)'
  - source: '测试台领取'
    detail: '测试按钮一次发齐 10 本义体手册；专用测试存档里可以反复领，不进正常经济。(据 TestMod.cs:5907-5925、20115-20118)'
related:
  - 'dsc_test_implant_gorilla'
  - 'dsc_clinic_mold_gorilla'
  - 'dsc_test_supply_saw'
  - 'dsc_test_supply_fixing'
  - 'dsc_clinic_manual_mantis'
notes: '200 C、占 2×2；大猩猩手臂原胚 1000 C，原胚上架要求医疗声望 40 起；成色 4 级及以上才算违禁，3 级「精良」不算（据 ViktorShopCatalog.cs:71、78、MedicalLedger.cs:78-106、BasicForge.cs:49-51、227-246）。'
---
