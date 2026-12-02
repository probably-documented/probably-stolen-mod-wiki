---
item_id: 'fate_wheel_fruit_seed'
mod: agri_expansion
title: ''
usage:
  - type: 'plant'
    text: '放进培养装置种下：只有超科技水培系统和Ⅴ级终端的集成农场能种，Ⅴ级以下的水培会把种子挡在种子位外，集成农场播种时会提示需要Ⅴ级终端'
    source: '据 AgriSuperCrops.cs:92-100,165-177；AgriSuperStartPatch.cs；AgriSuperStartCompatibilityPatch.cs；AgriFarm.cs:4560-4567'
  - type: 'culture'
    text: '标准周期 30 天，每轮消耗 100 mL 非液体干物质，培养物里不得含任何液体；得先把液体全部烘干，剩下的矿物质、植物质等干料都能用，农场不为它自动补水'
    source: '据 AgriSuperManual.cs:5,13；AgriSuperRules.cs:35-46,97-121；AgriSuperGrowth.cs:14-50；AgriFarm.cs:3314-3322'
  - type: 'harvest'
    text: '成熟固定收 1 颗命轮果，并返还 1 颗命轮树种子；周期是三种超科技作物里最长的'
    source: '据 AgriSuperRules.cs:35-46,61-77；AgriSuperCrops.cs:179-190'
  - type: 'gene-lock'
    text: '超科技种子不能改造基因：既不能把基因写进去，也提取不出可用的基因，提示里标着「无法改造基因」'
    source: '据 AgriSuperCrops.cs:196；AgriSuperGeneCheckPatch.cs；AgriSuperImmutableGenePatch.cs；AgriSuperExtractCheckPatch.cs'
sources:
  - source: '超科技走私商'
    detail: '与超科技走私商把话谈完，三种超科技种子和超科技水培系统会一起出现在它的直售货单上，种子标价 1000（据 AgriSuperHydro.cs:88-113；AgriSuperCrops.cs:88）'
  - source: '埃诺莉货单'
    detail: '集成农场终端修好后，埃诺莉在「复原」主题的来访货单里会各备 1 颗三种超科技种子（据 AgriEleanorStockRules.cs:57-70）'
related:
  - 'fate_wheel_fruit'
  - 'star_marrow_orchid_seed'
  - 'mimic_flower_seed'
  - 'agri_super_hydroponic'
notes: '单价 1000，种子名叫「命轮树种子」，种出来的树与结出的果实共用同一套数据（据 AgriSuperCrops.cs:47-54,89）。果实的单价是 2000，但种子与果实的实际成交价仍以商人货单为准。'
---
