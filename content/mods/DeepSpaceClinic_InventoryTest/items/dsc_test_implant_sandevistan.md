---
item_id: 'dsc_test_implant_sandevistan'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '脊柱义体，术前部位只能选「背部／脊柱」。柳叶刀沿脊柱左右各划一道纵切口，神经探针拖过两切口之间显露整段脊椎，点接口把斯安威斯坦接上，再进接线板。'
    source: '据 TestMod.cs:12508-12534、18380-18388、16149、16159-16160、InstrumentProfiles.cs:19-22'
  - type: 'process'
    text: '接线板数量按成色是简单 1 块、困难 2 块、专家 3 块；信号步进间隔也跟着难度缩到 0.44／0.40／0.32 秒。允许提前三格输入方向，撞板后重新接入只重试当前板。'
    source: '据 NeuralSnake.cs:211-226、337-344、416-425、SurgerySession.cs:522-529、TestMod.cs:16161-16162'
  - type: 'limit'
    text: '三件脊柱义体里它的标准价最高，开台时限仍是简单 100 秒、困难 120 秒、专家 160 秒；脊柱严格无菌判定不满足时，塌陷率从 0 抬到 60% 起。'
    source: '据 ClinicPricing.cs:29-42、SurgerySession.cs:485-494、SpinalSterility.cs:13-30、TestMod.cs:6044-6046'
  - type: 'limit'
    text: '成色 3 级起算违禁，3、4 级手术费翻倍；只有锻造能出成品，维克托货架只摆原胚和对应手册。'
    source: '据 BasicForge.cs:227-246、ClinicPricing.cs:76-103、ViktorShopCatalog.cs:70、78、90'
sources:
  - source: '义体加工炉'
    detail: '斯安威斯坦原胚 2000 C，配方是金属锭×3、稀有电子元件×1，助焊剂可选；出货口 2×2，锻造后原胚保留，成色按助焊剂档位掷。(据 ViktorShopCatalog.cs:70、78、BasicForge.cs:43-59、107-117、139-173、TestMod.cs:6737-6801)'
  - source: '诊所测试台'
    detail: '测试台「放入义体样品」按十种成品义体补货，斯安威斯坦也在其中；只补空缺，材料不扣。(据 TestMod.cs:19905-19926、20090-20099)'
related:
  - 'dsc_clinic_mold_sandevistan'
  - 'dsc_clinic_manual_sandevistan'
  - 'dsc_test_supply_neural_link'
  - 'dsc_test_supply_neural_probe'
  - 'dsc_test_implant_kerenzikov'
notes: '标准价 1400 C、占 2×2；成品不在维克托货架，卖价按材料成本+50 C 走；原胚要求医疗声望 60，成色 3 级起违禁（据 ClinicPricing.cs:29-42、56-59、ViktorShopCatalog.cs:70、90、MedicalLedger.cs:78-106、BasicForge.cs:227-246）。'
---
