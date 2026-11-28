---
item_id: 'agri_uniform_chef'
mod: agri_expansion
title: ''
usage:
  - type: 'craft'
    text: '缝纫机五道工序：预处理投高级布料 6、优质及以上水 2L、酒精 250mL，10 电过一夜；裁剪走小游戏；缝合投 3D 打印耗材 2、空气藻 6，10 电过小游戏；配装投切肉刀 1、厨刀 1、鳗鱼肉片 4、金属锭 4、大肉块 4、短角豚皮 2，10 电过一夜；最后校准'
    source: '据 AgriTailoringRules.cs:14,92-124,168-177,232-239;UniformRecipe.cs:26-37;AgriTailoringManualText.cs:24-29'
  - type: 'effect'
    text: '衣柜选定、次日起生效：料理与饮品的品质、每批多做一份的概率、卖价各 +15%；优秀品质 ×1.5、完美 ×2，即完美时三项各 +30%'
    source: '据 AgriUniformItems.cs:109-141(第 5 项);AgriTailoringRules.cs:34-45;AgriTailoringManualText.cs:59(第 5 项)'
  - type: 'limit'
    text: '多做一份的饮品同样要备足水，手册写明每份饮品耗水 500mL，别只按原批次数算；效果只覆盖料理与饮品，不涉及作物或养殖'
    source: '据 AgriTailoringManualText.cs:52,59(第 5 项)'
  - type: 'quality'
    text: '布料分占四成、小游戏分占六成，65 分起优秀、90 分起完美；价格在材料价值上加高级工钱 500，优秀 +20%、完美 +50%'
    source: '据 AgriTailoringRules.cs:21-32,47-51;AgriTailoringManualText.cs:48-55'
sources:
  - source: '缝纫机制作'
    detail: '高级档制服，共 30 电、两夜；配方与行当说明在《老裁缝的制衣笔记》里（据 AgriTailoringRules.cs:14,168-177;TailorView.cs:151-162;AgriTailoringManual.cs:96-107）'
related:
  - 'agri_uniform_breeder'
  - 'agri_uniform_gardener'
  - 'agri_uniform_security'
  - 'agri_uniform_buyer'
  - 'agri_uniform_chemist'
  - 'agri_uniform_gunsmith'
  - 'agri_fabric_advanced'
  - 'agri_wardrobe'
  - 'agri_tailoring_manual'
notes: '占 2×4 格，不可堆叠；材料价值 + 500 工钱后乘品质倍率（据 AgriUniformItems.cs:66,91-103;AgriTailoringRules.cs:47-51）。'
---
