---
item_id: 'agri_sewing_machine'
mod: agri_expansion
title: ''
usage:
  - type: 'craft'
    text: '开窗后先选一套制服，材料分次投进 10×16 的材料格，点「分批投入材料」只收当前工序要用的份量，没用上的留在暂存架、可整批退回；再点「开始本工序」逐道推进，成品从 10×8 的成品/返还格取走'
    source: '据 AgriSewingMachine.cs:31-76;TailorView.cs:112-142,151-162'
  - type: 'power'
    text: '电力槽要放有电的电池：裁剪与校准不耗电，预处理、衬层、缝合、配装、固化各 10 电；基础档共 20 电、高级档 30 电、奢侈档 50 电'
    source: '据 AgriTailoringRules.cs:71-78;AgriTailoringManualText.cs:17-35;TailorView.cs:222-249'
  - type: 'process'
    text: '裁剪、缝合、校准各是一场小游戏，分数计入成品品质；预处理、配装、固化要过夜，机器只在次日结算一次。中途关窗不会丢进度，状态存在机器自己的标签里'
    source: '据 AgriTailoringRules.cs:53-69;TailorView.cs:251-265,310-319;AgriSewingMachine.cs:79-94'
  - type: 'retry'
    text: '做完不满意可返工：重裁补 1 份同档布料，重缝补 1 份 3D 打印耗材，重校补 1 份普通电子元件；返工不另等一夜、不多收电，按新手艺重新计分'
    source: '据 TailorView.cs:321-348;AgriTailoringManualText.cs:43-45'
  - type: 'quality'
    text: '成品分三档：布料分（普通 60、优秀 80、完美 100，衬层计入）占四成，小游戏分占六成，65 分起优秀、90 分起完美；价格按材料价值加工钱（基础 300、高级 500、奢侈 1000）再乘品质倍率'
    source: '据 AgriTailoringRules.cs:21-51;TailorJob.cs:37-70;AgriTailoringManualText.cs:48-55'
sources:
  - source: '缝纫工艺解锁'
    detail: '网络升级「缝纫工艺」花 800、前置「退休农夫」，解锁时连同衣柜与制衣笔记一起发放；若丢失且当前没有，医生处会重新上架（据 AgriTailoringAccess.cs:28-40,44-91）'
related:
  - 'agri_wardrobe'
  - 'agri_tailoring_manual'
  - 'agri_fabric_basic'
  - 'agri_fabric_advanced'
  - 'agri_fabric_luxury'
  - 'agri_rat_hide'
notes: '价格 500，占 3×3 格；整台机器当容器与标准机械使用，成品与返还格由机器自己写入，不接玩家手动放入的物品（据 AgriSewingMachine.cs:57-65）。'
---
