---
item_id: 'dsc_clinic_manual_neural'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'learn'
    text: '双击翻页：碘伏、洞巾、柳叶刀、神经探针、神经接线笔、针线组合、纱布 7 件，加突触加速器和麻醉品；术区是背部／脊柱，不是后颈芯片口。'
    source: '据 TestMod.cs:15625-15655、15892-15919、16157-16162'
  - type: 'process'
    text: '接线板逐块过：探针显露脊椎后点接口接入突触加速器，回车或空格启动信号、WASD 或方向键避开障碍送到出口；接完的板会保留，撞板只重试当前这一块，不用从头再来。'
    source: '据 TestMod.cs:16159-16162'
  - type: 'limit'
    text: '这本手册教的是脊柱段突触加速器，不覆盖枕颈脑机接口；脑机芯片的等级匹配、破解器和同步条在那本《基础个人连接接口手术手册》里。'
    source: '据 TestMod.cs:16179-16183、17194-17201'
sources:
  - source: '维克托夜间诊所'
    detail: '收徒后 200 C 上架；突触加速器原胚 2000 C（医疗声望 60 起），成型义体 650 C，与手册同一货架。(据 TestMod.cs:15398-15410、ViktorShopCatalog.cs:68、78、95、MedicalLedger.cs:78-106)'
  - source: '测试台领取'
    detail: '测试台的「领取测试手册与收纳盒」一次给出包括这本在内的 10 本义体手册。(据 TestMod.cs:5907-5925、20115-20118)'
related:
  - 'dsc_test_implant_neural'
  - 'dsc_clinic_mold_neural'
  - 'dsc_test_supply_neural_probe'
  - 'dsc_clinic_manual_kerenzikov'
  - 'dsc_clinic_manual_brain'
notes: '200 C、占 2×2；突触加速器成色 3 级起算违禁品，4 级更是；低纯度麻醉会让接线出现随机方向干扰，手术费在 3、4 级成色时翻倍（据 BasicForge.cs:227-246、ClinicPricing.cs:86-103、TestMod.cs:15837）。'
---
