---
item_id: 'agri_uniform_gunsmith'
mod: agri_expansion
title: ''
usage:
  - type: 'craft'
    text: '缝纫机七道工序：预处理投奢侈布料 6、纯水 2L、酒精 500mL，10 电过一夜；衬层投高级布料 3、3D 打印耗材 2，10 电当日做完；裁剪；缝合投耗材 2、稳定剂 250mL，10 电；配装投枪械零件 6、金属锭 6、等离子切割机 1、II／III 级武器许可证 1、卷绒 2、短角豚皮 4，10 电过一夜；固化投高纯度金属锭 2、耗材 2，10 电过一夜；最后校准。耗材合计 6 份'
    source: '据 AgriTailoringRules.cs:18,92-124,206-214,216-240;UniformRecipe.cs:38-47;AgriTailoringManualText.cs:31-35'
  - type: 'limit'
    text: '配装要的 II／III 级武器许可证只借来核对，交上去会返还，别当消耗品留着；枪械零件与金属锭是真消耗'
    source: '据 AgriTailoringRules.cs:212;AgriTailoringManualText.cs:9-11'
  - type: 'effect'
    text: '衣柜选定、次日起生效：组装枪械、打印机打印近战武器、或首次给枪装上配件后，有 25% 机会把成色提一级；卖武器 +15% 价钱，专买武器的客人预算 +25%；优秀品质 ×1.5、完美 ×2，即完美时 50%、+30%、+50%'
    source: '据 AgriUniformItems.cs:109-141(第 9 项);AgriTailoringRules.cs:34-45;AgriUniformGunAssembly.cs:9-25;AgriUniformGunModding.cs:18-37;AgriUniformWeaponBudget.cs:17-40'
  - type: 'quality'
    text: '布料分占四成、小游戏分占六成，65 分起优秀、90 分起完美；价格在材料价值上加奢侈工钱 1000，优秀 +20%、完美 +50%'
    source: '据 AgriTailoringRules.cs:21-32,47-51;AgriTailoringManualText.cs:48-55'
sources:
  - source: '缝纫机制作'
    detail: '奢侈档制服，共 50 电、三夜；配方与行当说明在《老裁缝的制衣笔记》里（据 AgriTailoringRules.cs:18,206-214;TailorView.cs:151-162;AgriTailoringManual.cs:96-107）'
related:
  - 'agri_uniform_breeder'
  - 'agri_uniform_gardener'
  - 'agri_uniform_chef'
  - 'agri_uniform_security'
  - 'agri_uniform_buyer'
  - 'agri_uniform_chemist'
  - 'agri_fabric_luxury'
  - 'agri_wardrobe'
  - 'agri_tailoring_manual'
notes: '占 2×4 格，不可堆叠；数据里同时归入 HOUSEHOLD_GOOD 与 LUXURY_ITEM；成色已到顶后不再提升（据 AgriUniformEffects.cs:48-63;AgriUniformItems.cs:60-66）。'
---
