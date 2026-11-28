---
item_id: 'agri_uniform_security'
mod: agri_expansion
title: ''
usage:
  - type: 'craft'
    text: '缝纫机五道工序：预处理投高级布料 6、优质及以上水 2L、酒精 250mL，10 电过一夜；裁剪走小游戏；缝合投 3D 打印耗材 2、空气藻 6，10 电过小游戏；配装投警报系统 1、便携式 X 射线扫描仪 1、眩晕警棍 2、价值超过 500 的枪械 1、金属锭 4、卷绒 2、短角豚皮 4，10 电过一夜；最后校准'
    source: '据 AgriTailoringRules.cs:15,92-124,178-187,216-240;UniformRecipe.cs:26-37;TailorView.cs:188-214;AgriTailoringManualText.cs:24-29'
  - type: 'limit'
    text: '配装要的那把枪是整枪连同配件一起消耗，投入前机器会单独弹窗列出枪名、价值与全部配件让人确认，确认后不能退回；许可证只借来核对、会返还，真枪不一样'
    source: '据 TailorView.cs:188-214;AgriTailoringManualText.cs:9-11'
  - type: 'effect'
    text: '衣柜选定、次日起生效：免于被偷；犯罪档案增长 −25%、旧案消退快 25%；遇上检查可用钱打发，普通品质要 200、优秀 150、完美 100（越好的衣服越好说话）'
    source: '据 AgriUniformItems.cs:109-141(第 6 项);AgriTailoringRules.cs:34-45;AgriTailoringManualText.cs:59(第 6 项)'
  - type: 'quality'
    text: '布料分占四成、小游戏分占六成，65 分起优秀、90 分起完美；价格在材料价值上加高级工钱 500，优秀 +20%、完美 +50%'
    source: '据 AgriTailoringRules.cs:21-32,47-51;AgriTailoringManualText.cs:48-55'
sources:
  - source: '缝纫机制作'
    detail: '高级档制服，共 30 电、两夜；配方与行当说明在《老裁缝的制衣笔记》里（据 AgriTailoringRules.cs:15,178-187;TailorView.cs:151-162;AgriTailoringManual.cs:96-107）'
related:
  - 'agri_uniform_breeder'
  - 'agri_uniform_gardener'
  - 'agri_uniform_chef'
  - 'agri_uniform_buyer'
  - 'agri_uniform_chemist'
  - 'agri_uniform_gunsmith'
  - 'agri_fabric_advanced'
  - 'agri_wardrobe'
  - 'agri_tailoring_manual'
notes: '占 2×4 格，不可堆叠；材料价值 + 500 工钱后乘品质倍率，贿赂额度不随品质倍率变化，另有单独三档（据 AgriUniformItems.cs:66,91-103,119;AgriTailoringRules.cs:47-51）。'
---
