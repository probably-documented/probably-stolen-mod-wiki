---
item_id: 'dsc_test_implant_kerenzikov'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '成品进准备区后选「背部／脊柱」，选别的部位开台会被「这件神经义体需要选择背部／脊柱」拦下。柳叶刀在脊柱左右各划一道纵切口，神经探针沿两切口之间拖出整段脊椎，再点露出的接口接入义体。'
    source: '据 TestMod.cs:12508-12534、18380-18388、16149、16159-16160、InstrumentProfiles.cs:19-22'
  - type: 'process'
    text: '接入后进接线板：回车或空格启动信号，用 WASD／方向键把光点送到出口，可提前三格预输入转向；撞板后重新接入只重试当前板，之前完成的板保留。接线板数量按难度是简单 1 块、困难 2 块、专家 3 块。'
    source: '据 TestMod.cs:16161-16162、SurgerySession.cs:508-512、NeuralSnake.cs:211-226、52-66'
  - type: 'limit'
    text: '脊柱手术按严格无菌判定：铺好洞巾、术区消毒到 76%、这次手术里每件可复用器械首次使用前污染为 0，三者缺一都会让术后塌陷率从 0 抬到 60% 起，并扣精神余量；接入时限是简单 100 秒、困难 120 秒、专家 160 秒。'
    source: '据 TestMod.cs:6044-6046、SpinalSterility.cs:13-30、SurgerySession.cs:485-494'
  - type: 'limit'
    text: '成色 3 级就算违禁（与突触加速器、斯安威斯坦同列），4 级更是；3、4 级成色的手术费翻倍，开台会被记成违禁手术。'
    source: '据 BasicForge.cs:227-246、ClinicPricing.cs:76-103、180'
sources:
  - source: '义体加工炉'
    detail: '克伦齐科夫原胚 2000 C，加金属锭×2、稀有电子元件×1，助焊剂可选；出货口要 2×2，锻造后原胚保留，成色按助焊剂档位掷。(据 ViktorShopCatalog.cs:69、78、BasicForge.cs:43-59、103-106、139-173、TestMod.cs:6737-6801、6827-6840)'
  - source: '诊所测试台'
    detail: '测试台「放入义体样品」直接补一件克伦齐科夫成品，不经过维克托货架，也不消耗材料。(据 TestMod.cs:19905-19926、20090-20099)'
related:
  - 'dsc_clinic_mold_kerenzikov'
  - 'dsc_clinic_manual_kerenzikov'
  - 'dsc_test_supply_neural_probe'
  - 'dsc_test_supply_neural_link'
  - 'dsc_test_implant_sandevistan'
notes: '标准价 800 C、占 2×2；成品不在维克托货架，卖价按材料成本+50 C 走；原胚要医疗声望 60 才解锁（据 ClinicPricing.cs:29-42、56-59、ViktorShopCatalog.cs:69、90、MedicalLedger.cs:78-106）。'
---
