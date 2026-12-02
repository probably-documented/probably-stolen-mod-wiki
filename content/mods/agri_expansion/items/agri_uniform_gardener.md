---
item_id: 'agri_uniform_gardener'
mod: agri_expansion
title: ''
usage:
  - type: 'craft'
    text: '在缝纫机选这套后走五道工序：预处理投高级布料 6、优质及以上水 2L、酒精 250mL，花 10 电过一夜；裁剪走小游戏；缝合投 3D 打印耗材 2、空气藻 6，花 10 电过小游戏；配装投不同作物种子 12、水培营养片 12、不同植物专属模组 6、植物分析仪 1、卷绒 2、穗羽 2，花 10 电过一夜；最后校准'
    source: '据 AgriTailoringRules.cs:13,92-124,159-167,216-240;UniformRecipe.cs:26-37;AgriTailoringManualText.cs:24-29'
  - type: 'effect'
    text: '衣柜选定、次日起生效：普通作物产量 +25%，生长需求 −25%，污染造成的损失 −25%；优秀品质 ×1.5、完美 ×2，即完美时产量 +50%、需求与污染各 −50%'
    source: '据 AgriUniformItems.cs:109-141(第 4 项);AgriTailoringRules.cs:34-45;AgriTailoringManualText.cs:59(第 4 项)'
  - type: 'limit'
    text: '只对普通作物生效，手册明说稀有作物有自己的脾气，不会因此凭空多结果；种子与模组要求「不同」，同一种重复放不算数'
    source: '据 AgriTailoringManualText.cs:59(第 4 项);AgriTailoringRules.cs:162-164'
  - type: 'quality'
    text: '布料分（60/80/100）占四成、小游戏分占六成，65 分起优秀、90 分起完美；价格在材料价值上加高级工钱 500，优秀 +20%、完美 +50%'
    source: '据 AgriTailoringRules.cs:21-32,47-51;AgriTailoringManualText.cs:48-55'
sources:
  - source: '缝纫机制作'
    detail: '高级档制服，共 30 电、两夜；配方与行当说明在《老裁缝的制衣笔记》里（据 AgriTailoringRules.cs:13,159-167;TailorView.cs:151-162;AgriTailoringManual.cs:96-107）'
related:
  - 'agri_uniform_breeder'
  - 'agri_uniform_chef'
  - 'agri_uniform_security'
  - 'agri_uniform_buyer'
  - 'agri_uniform_chemist'
  - 'agri_uniform_gunsmith'
  - 'agri_fabric_advanced'
  - 'agri_wardrobe'
  - 'agri_tailoring_manual'
notes: '占 2×4 格，不可堆叠；材料价值 + 500 工钱后乘品质倍率（据 AgriUniformItems.cs:66,91-103;AgriTailoringRules.cs:47-51）。'
---
