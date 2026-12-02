---
item_id: 'box_condom_003'
mod: probably_adult_goods
title: ''
usage:
  - type: 'drag-target'
    text: '拖进避孕套盒Ⅲ型才能收纳:盒子只有 4×3 的内格、最多 12 只,只接受 0.03 规格,其它厚度会被拒绝。'
    source: '据 ContainerFactory.cs:68-92(准入判定在第 92 行)、7-11'
  - type: 'sell'
    text: '带成人用品类型,空盒基础价 4;装入避孕套后按容器价值规则加价,整盒出售时按盒内数量计价。'
    source: '据 ContainerFactory.cs:91-93、ItemSheet.cs 的类型表'
sources:
  - source: '卖原版避孕套包'
    detail: '把原版的避孕套包(pack_condom)放上柜台出售时,柜台会改生成一只随机装 1~8 只的盒Ⅱ或盒Ⅲ,两者各半。'
    probability: '盒Ⅱ/盒Ⅲ各 50%(据 Patch_SellPackCondomString.cs:18-24、Prebuilt.cs:20-25)'
  - source: '商人进货(计生用品)'
    detail: '拾荒者家居池给计生用品 35 的份额、普通池 30,黑市家居池 50、黑市医疗档 100;商人预装时按 1~12 只随机填充。'
    probability: '据 MerchantStock.cs:10、20、44、48 与 Prebuilt.cs:13-18'
related:
  - 'condom_003'
  - 'box_condom_001'
  - 'box_condom_002'
  - 'box_birth_control'
notes: '价格 4、3×2;商人池排除散装避孕套与盒Ⅰ,盒Ⅱ/盒Ⅲ不受影响(据 ItemCatalog.cs:207)。'
---
