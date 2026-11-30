---
item_id: 'dsc_clinic_manual_kerenzikov'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'learn'
    text: '双击翻页：材料页是碘伏、洞巾、柳叶刀、神经探针、神经接线笔、针线组合、纱布 7 件，加克伦齐科夫本体和麻醉品；步骤从脊柱左右各一道纵切口开始，先露脊椎再接线。'
    source: '据 TestMod.cs:15625-15655、15892-15919、16149、16159-16162'
  - type: 'process'
    text: '脊柱接线：神经探针按住沿两道切口中间拖过，显露整段脊椎；点暴露的接口接入义体后进接线板，回车或空格启动信号，用 WASD／方向键引导光点避开障碍到出口，可提前三格输入转向，撞板后重新接入只重试当前板。'
    source: '据 TestMod.cs:16159-16162'
  - type: 'limit'
    text: '麻醉纯度不足时接线会出现随机方向干扰，光点会被带偏；这本手册的麻醉页给的建议是简单≥70%、困难≥85%、专家≥95%，按真实成分算。'
    source: '据 TestMod.cs:15834-15838'
sources:
  - source: '维克托夜间诊所'
    detail: '收徒后 200 C 上架「手术手册」档；克伦齐科夫原胚 2000 C，要求医疗声望 60 起，成型义体 800 C。(据 TestMod.cs:15398-15410、ViktorShopCatalog.cs:69、78、95、MedicalLedger.cs:78-106)'
  - source: '测试台领取'
    detail: '测试按钮会把 10 本义体手册一起发下来，不经过维克托货架。(据 TestMod.cs:5907-5925、20115-20118)'
related:
  - 'dsc_test_implant_kerenzikov'
  - 'dsc_clinic_mold_kerenzikov'
  - 'dsc_test_supply_neural_link'
  - 'dsc_clinic_manual_neural'
  - 'dsc_clinic_manual_hands'
notes: '200 C、占 2×2；克伦齐科夫成色 3 级就算违禁（与突触加速器、斯安威斯坦同列），4 级更是；3、4 级成色的手术费还会翻倍（据 BasicForge.cs:227-246、ClinicPricing.cs:76-107）。'
---
