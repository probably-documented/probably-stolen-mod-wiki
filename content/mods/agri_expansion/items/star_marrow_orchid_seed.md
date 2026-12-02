---
item_id: 'star_marrow_orchid_seed'
mod: agri_expansion
title: ''
usage:
  - type: 'plant'
    text: '放进培养装置种下：只有超科技水培系统和Ⅴ级终端的集成农场能种，Ⅴ级以下的水培会把种子挡在种子位外，集成农场播种时会提示需要Ⅴ级终端'
    source: '据 AgriSuperCrops.cs:92-100,165-177；AgriSuperStartPatch.cs；AgriSuperStartCompatibilityPatch.cs；AgriFarm.cs:4560-4567'
  - type: 'culture'
    text: '标准周期 14 天，每轮消耗 500 mL 百分之百的纯水，水里不能有矿物质、植物质或任何污物；环境不符就停止生长，不扣培养物也不耗电'
    source: '据 AgriSuperManual.cs:5,17；AgriSuperRules.cs:35-46,97-121；AgriSuperGrowth.cs:14-50'
  - type: 'harvest'
    text: '健康满时一次收 6 株星髓兰（健康越低越少，最低 1 株），并固定返还 1 颗星髓兰种子'
    source: '据 AgriSuperRules.cs:61-77；AgriSuperCrops.cs:179-190'
  - type: 'gene-lock'
    text: '超科技种子不能改造基因：既不能把基因写进去，也提取不出可用的基因，手册与提示里都标着「无法改造基因」'
    source: '据 AgriSuperCrops.cs:196；AgriSuperGeneCheckPatch.cs；AgriSuperImmutableGenePatch.cs；AgriSuperExtractCheckPatch.cs'
  - type: 'auto-water'
    text: '种在集成农场里时，只要自动供水开着、容器里现有的又全是纯水，农场会从水模块补纯水并填到设定的补水比例，是三种超科技种子里唯一享有自动补水的'
    source: '据 AgriFarm.cs:6252-6270,3314-3322；AgriSuperManual.cs:5'
sources:
  - source: '超科技走私商'
    detail: '与超科技走私商把话谈完，三种超科技种子和超科技水培系统会一起出现在它的直售货单上，种子标价 1000（据 AgriSuperHydro.cs:88-113；AgriSuperCrops.cs:88）'
  - source: '埃诺莉货单'
    detail: '集成农场终端修好后，埃诺莉在「复原」主题的来访货单里会各备 1 颗三种超科技种子（据 AgriEleanorStockRules.cs:57-70）'
related:
  - 'star_marrow_orchid'
  - 'mimic_flower_seed'
  - 'fate_wheel_fruit_seed'
  - 'agri_super_hydroponic'
notes: '单价 1000，收成里另返 1 颗种子，所以种一次可以一直续种。植物定义里的生长进度按天数乘 8 记，源码未写出这 8 的含义，界面上的周期以手册的 14 天为准（据 AgriSuperCrops.cs:63；AgriSuperManual.cs:5）。'
---
