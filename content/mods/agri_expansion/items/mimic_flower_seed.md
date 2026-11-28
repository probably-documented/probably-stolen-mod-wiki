---
item_id: 'mimic_flower_seed'
mod: agri_expansion
title: ''
usage:
  - type: 'plant'
    text: '放进培养装置种下：只有超科技水培系统和Ⅴ级终端的集成农场能种，Ⅴ级以下的水培会把种子挡在种子位外，集成农场播种时会提示需要Ⅴ级终端'
    source: '据 AgriSuperCrops.cs:92-100,165-177；AgriSuperStartPatch.cs；AgriSuperStartCompatibilityPatch.cs；AgriFarm.cs:4560-4567'
  - type: 'culture'
    text: '标准周期 16 天，每轮消耗 200 mL 培养物，培养物里一滴水都不能有；含水的混合物不算数，要自己配好再放进去，农场不会替它自动补水或补肥'
    source: '据 AgriSuperManual.cs:5,15；AgriSuperRules.cs:35-46,97-121；AgriSuperGrowth.cs:14-50；AgriFarm.cs:3314-3322'
  - type: 'harvest'
    text: '成熟时按健康度收 4 到 8 朵拟似花，并固定返还 1 颗拟似花种子'
    source: '据 AgriSuperRules.cs:61-77；AgriSuperCrops.cs:179-190'
  - type: 'gene-lock'
    text: '超科技种子不能改造基因：既不能把基因写进去，也提取不出可用的基因，提示里标着「无法改造基因」'
    source: '据 AgriSuperCrops.cs:196；AgriSuperGeneCheckPatch.cs；AgriSuperImmutableGenePatch.cs；AgriSuperExtractCheckPatch.cs'
sources:
  - source: '超科技走私商'
    detail: '与超科技走私商把话谈完，三种超科技种子和超科技水培系统会一起出现在它的直售货单上，种子标价 1000（据 AgriSuperHydro.cs:88-113；AgriSuperCrops.cs:88）'
  - source: '埃诺莉货单'
    detail: '集成农场终端修好后，埃诺莉在「复原」主题的来访货单里会各备 1 颗三种超科技种子（据 AgriEleanorStockRules.cs:57-70）'
related:
  - 'mimic_flower'
  - 'star_marrow_orchid_seed'
  - 'fate_wheel_fruit_seed'
  - 'agri_super_hydroponic'
notes: '单价 1000，收成里另返 1 颗种子。产量随健康度从 4 朵涨到 8 朵，是三种超科技作物里唯一产量会超过 6 份的一种（据 AgriSuperRules.cs:72-75）。'
---
