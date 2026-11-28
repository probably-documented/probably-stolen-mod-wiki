---
item_id: 'agri_uniform_breeder'
mod: agri_expansion
title: ''
usage:
  - type: 'craft'
    text: '在缝纫机里先选这套，再逐道工序投料：裁剪投 6 份基础布料开始裁剪小游戏；缝合再投 2 份 3D 打印耗材走缝合小游戏，花 10 电；配装投医疗用品（普通）2、空气藻 4、线缆 2、老鼠皮 6、卷绒 2、穗羽 2，再花 10 电，过一夜后才算做完，成品从成品栏取走'
    source: '据 AgriTailoringRules.cs:12,150-158,216-240;TailorView.cs:151-162;AgriTailoringManualText.cs:17-23'
  - type: 'effect'
    text: '在衣柜选定、次日起生效：鱼鼠生长与出肉各 +25%，挑出好基因的机会是原概率的 1.5 倍；优秀品质效果 ×1.5、完美 ×2，即完美时 +50% 与 2 倍概率'
    source: '据 AgriUniformItems.cs:109-141(第 3 项);AgriTailoringRules.cs:34-45;AgriTailoringManualText.cs:59(第 3 项)'
  - type: 'wear'
    text: '只能挂进 3×4 衣柜，与其余制服合计最多 30 件；在衣柜「穿戴」页点选后带 ● 标记，次日清早生效，白天换装要等到明早，一次只算一套'
    source: '据 AgriWardrobe.cs:84,114-142,207-229'
  - type: 'quality'
    text: '成品名带（普通/优秀/完美）：布料分（普通 60、优秀 80、完美 100，衬层也计入）占四成、三道小游戏分数占六成，65 分起优秀、90 分起完美；价格在材料价值上加基础工钱 300，优秀再 +20%、完美 +50%'
    source: '据 AgriTailoringRules.cs:21-32,47-51;AgriTailoringManualText.cs:48-55'
sources:
  - source: '缝纫机制作'
    detail: '九套制服都在缝纫机上按行当配方缝出，本套是基础档：20 电、一夜，配方页列在《老裁缝的制衣笔记》第 7 页起（据 AgriTailoringRules.cs:8-19,90-241;AgriTailoringManual.cs:96-107）'
related:
  - 'agri_uniform_gardener'
  - 'agri_uniform_chef'
  - 'agri_uniform_security'
  - 'agri_uniform_buyer'
  - 'agri_uniform_chemist'
  - 'agri_uniform_gunsmith'
  - 'agri_rat_hide'
  - 'agri_wardrobe'
  - 'agri_tailoring_manual'
notes: '占 2×4 格，不可堆叠，每件带独立身份标签；数据里没有静态价格，按投入材料价值加 300 工钱再乘品质倍率结算（据 AgriUniformItems.cs:66,91-103;AgriTailoringRules.cs:47-51）。'
---
