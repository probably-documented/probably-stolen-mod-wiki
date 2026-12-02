---
item_id: 'dsc_test_implant_neural'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '成品进准备区，术前选「背部／脊柱」；选错部位会提示这件神经义体要选背部。柳叶刀沿脊柱两侧各拖一道纵切口，神经探针在两切口之间按住拖动显露脊椎，然后点接口把义体接进去。'
    source: '据 TestMod.cs:12508-12534、18380-18388、16149、16159-16160、InstrumentProfiles.cs:19-22'
  - type: 'process'
    text: '接线板按难度给 1／2／3 块：回车或空格启动信号，WASD 或方向键引路，避开电路障碍到出口；可提前三格输入转向，撞板后重新接入只重试当前板。全部接通后才进缝合，接线板不会因为一次碰撞整盘作废。'
    source: '据 TestMod.cs:16161-16162、NeuralSnake.cs:211-226、343、416'
  - type: 'limit'
    text: '脊柱段时限是简单 100 秒、困难 120 秒、专家 160 秒，比普通部位长；但无菌要求也最严：洞巾、消毒到 76%、这次手术里每件可复用器械首次使用前零污染缺一项，术后塌陷率就从 0 变成 60% 起。'
    source: '据 SurgerySession.cs:485-494、TestMod.cs:6044-6046、SpinalSterility.cs:13-30'
  - type: 'limit'
    text: '成色 3 级起算违禁，3、4 级的手术费翻倍；低纯度麻醉会让接线出现随机方向干扰，进手术室前先看麻醉品的真实纯度。'
    source: '据 BasicForge.cs:227-246、ClinicPricing.cs:76-103、TestMod.cs:15837-15843'
sources:
  - source: '义体加工炉'
    detail: '突触加速器原胚 2000 C，加金属锭×2、报废模组×1，助焊剂可选；原胚保留，成品进 2×2 出货口，成色由助焊剂档位与掷骰决定。(据 ViktorShopCatalog.cs:68、78、BasicForge.cs:43-59、99-102、139-173、TestMod.cs:6737-6801)'
  - source: '诊所测试台'
    detail: '测试按钮按种类补成品义体，突触加速器也在名单里；和原胚、助焊剂不是同一条获取路径。(据 TestMod.cs:19905-19926、20090-20099)'
related:
  - 'dsc_clinic_mold_neural'
  - 'dsc_clinic_manual_neural'
  - 'dsc_test_supply_neural_probe'
  - 'dsc_test_supply_neural_link'
  - 'dsc_test_implant_kerenzikov'
notes: '标准价 650 C、占 2×2；成品不上维克托货架，卖价按材料成本+50 C 算；原胚要医疗声望 60 才解锁，成色 3 级起违禁（据 ClinicPricing.cs:29-42、56-59、ViktorShopCatalog.cs:68、90、MedicalLedger.cs:78-106、BasicForge.cs:227-246）。'
---
