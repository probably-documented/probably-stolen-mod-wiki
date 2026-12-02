---
item_id: 'agri_uniform_buyer'
mod: agri_expansion
title: ''
usage:
  - type: 'craft'
    text: '缝纫机七道工序：预处理投奢侈布料 6、纯水 2L、酒精 500mL，10 电过一夜；衬层投高级布料 3、3D 打印耗材 2，10 电当日做完；裁剪；缝合投耗材 2、稳定剂 250mL，10 电；配装投标签打印机 1、蓝色标签打印机 1、放大镜 1、不同奢侈品 10、卷绒 4、穗羽 2，10 电过一夜；固化投高纯度金属锭 2、耗材 2，10 电过一夜；最后校准。耗材合计 6 份'
    source: '据 AgriTailoringRules.cs:16,92-124,188-196,216-240;UniformRecipe.cs:38-47;AgriTailoringManualText.cs:31-35'
  - type: 'effect'
    text: '衣柜选定、次日起生效：卖货收入 +15%，进货支出 −15%；优秀品质 ×1.5、完美 ×2，即完美时两头各 30%'
    source: '据 AgriUniformItems.cs:109-141(第 7 项);AgriTailoringRules.cs:34-45;AgriTailoringManualText.cs:59(第 7 项)'
  - type: 'limit'
    text: '配装要求的奢侈品必须十种各不相同，重复的同款不计数；价格谈得再好也得自己数清件数，效果只改价不改货'
    source: '据 AgriTailoringRules.cs:194;AgriTailoringManualText.cs:59(第 7 项)'
  - type: 'quality'
    text: '布料分（60/80/100）占四成、小游戏分占六成，65 分起优秀、90 分起完美；价格在材料价值上加奢侈工钱 1000，优秀 +20%、完美 +50%'
    source: '据 AgriTailoringRules.cs:21-32,47-51;AgriTailoringManualText.cs:48-55'
sources:
  - source: '缝纫机制作'
    detail: '奢侈档制服，共 50 电、三夜；配方与行当说明在《老裁缝的制衣笔记》里（据 AgriTailoringRules.cs:16,188-196;TailorView.cs:151-162;AgriTailoringManual.cs:96-107）'
related:
  - 'agri_uniform_breeder'
  - 'agri_uniform_gardener'
  - 'agri_uniform_chef'
  - 'agri_uniform_security'
  - 'agri_uniform_chemist'
  - 'agri_uniform_gunsmith'
  - 'agri_fabric_luxury'
  - 'agri_wardrobe'
  - 'agri_tailoring_manual'
notes: '占 2×4 格，不可堆叠；因属奢侈档，数据里同时归入 LUXURY_ITEM；材料价值 + 1000 工钱后乘品质倍率（据 AgriUniformItems.cs:60-64,66,91-103;AgriTailoringRules.cs:47-51）。'
---
