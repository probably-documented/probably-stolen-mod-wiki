---
item_id: 'aq_salt'
mod: 'native_aquaculture_expansion'
usage:
  - type: 'craft'
    text: '腌制台肉类配方的固定配料：盐槽放 1 份食用盐，原料槽放 1 份鱼尸、鱼肉片或鼠肉，点开始加工后原料和盐当场消耗，2 晚后可取盐腌鱼肉或盐腌鼠肉；盐槽只认食用盐，别的东西放不进去'
    source: '据 BriningStation.cs:65-67,106-135;ProcessingJob.cs:102-105,120-132'
  - type: 'craft'
    text: '精制高级鱼子酱的三件原料之一：1 份鱼子酱、1 份食用盐、1 个空罐头盒，同样要 2 晚；鲟鱼卵不能顶替鱼子酱，缺盐时腌制台提示需要一份食用盐'
    source: '据 CaviarRecipe.cs:7-35;ProcessingJob.cs:108-117,26'
  - type: 'sell'
    text: '基础价 8，可按家庭用品单份出售'
    source: '据 ExtensionItemDirectory.cs:9,34-42'
sources:
  - source: '水产供货商常备货'
    detail: '供货商在第 1、4、7……天来访，货单固定列两次食用盐，也就是每次带 2 份，和空罐头盒、鱼药、饲料、鱼苗一起卖，不随设备批次轮换；据 AquacultureSupplier.cs:14,27-62'
    probability: '每次来访 2 份'
related:
  - 'aq_salted_fish'
  - 'aq_quality_caviar'
  - 'aq_brining_station'
  - 'aq_empty_can'
notes: '价格 8，占 2×2 格，带 HOUSEHOLD_GOOD；每批腌制或精制各消耗 1 份，配方之外没有别的用途（据 ExtensionItemDirectory.cs:9,34-42;ItemFootprints.cs:51-54;ProcessingJob.cs:169-175,225-226）。'
---
