---
item_id: 'dsc_clinic_manual_brain'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'learn'
    text: '双击翻页：材料页是碘伏、洞巾、柳叶刀、神经探针、神经接线笔、针线组合、纱布 7 件，另加患者要求的那一级脑机芯片和麻醉品；芯片等级必须与病人诉求一致，放错等级开不了台。'
    source: '据 TestMod.cs:15892-15910、16179-16183、18359-18377'
  - type: 'process'
    text: '枕颈术式：神经探针点后颈术区显露旧接口，自动换器械后再点一次放入芯片；接线板用回车或空格启动、WASD 转向送往各板出口，接通后看同步条，指针进中央安全区时按空格或回车确认。'
    source: '据 TestMod.cs:16180-16182'
  - type: 'limit'
    text: '连接超时或最终同步失败会烧毁大脑；普通接口不能治愈 AI 人格夺舍，这一点手册在操作页底部单独标出。'
    source: '据 TestMod.cs:16212、BrainInterfaceCourse.cs:78-86'
  - type: 'order'
    text: '上架条件最严：先解锁脊柱神经手术线、医疗声望到 80，等维克托上门介绍脑机接口之后，这本手册才和加密芯片原胚、芯片破解器一起进维克托货架，200 C。'
    source: '据 TestMod.cs:17194-17201、2788-2804、BrainInterfaceCourse.cs:7、37-48'
sources:
  - source: '维克托夜间诊所'
    detail: '脑机引荐事件之后才上架「手术手册」档，200 C；引荐本身要求已经解锁 neural 线且医疗声望≥80，两个条件缺一不出货。(据 TestMod.cs:2788-2804、17194-17201、ViktorShopCatalog.cs:64)'
  - source: '测试台领取'
    detail: '测试台的批量发手册按钮也会给这一本，但不会因此解开脑机手术的病人线。(据 TestMod.cs:5907-5925、20115-20118)'
related:
  - 'dsc_test_implant_brain'
  - 'dsc_clinic_mold_brain'
  - 'dsc_clinic_chip_decoder'
  - 'dsc_clinic_chip_coprocessor'
  - 'dsc_clinic_manual_neural'
notes: '200 C、占 2×2；图标复用 dsc_manual_neural，与突触加速器手册同一张贴图；成色 3 级起算违禁品；脑机手术费另按芯片等级和材料核算，3 级固定 21000（据 TestMod.cs:5850、5864、BasicForge.cs:227-246、ClinicPricing.cs:109-130）。'
---
