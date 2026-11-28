---
item_id: 'star_marrow_orchid'
mod: agri_expansion
title: ''
usage:
  - type: 'record-gene'
    text: '把写过基因的磁盘拖到花上，花会记下磁盘里的基因，磁盘本身不消耗；花必须是单独的一朵，成叠的不能记录'
    source: '据 AgriSuperCrops.cs:199-204；AgriSuperEffects.cs:33-70；AgriSuperManual.cs:17'
  - type: 'improve-seed'
    text: '把这朵记录过基因的花拖到一颗未种下的普通种子上：种子上已有同一基因就升一级，没有就从Ⅰ级写起；基因冲突或已到上限时不消耗花，已经种下或成叠的种子不能作为目标，超科技种子完全不能改造'
    source: '据 AgriSuperEffects.cs:72-98；AgriSuperGeneCheckPatch.cs；AgriSuperImmutableGenePatch.cs；AgriSuperManual.cs:17'
  - type: 'plant'
    text: '用星髓兰种子在超科技水培系统或Ⅴ级终端的集成农场里种：标准周期 14 天，每轮消耗 500 mL 百分之百的纯水，不得含矿物质、植物质或污物；健康满时一次收 6 株，另返还 1 颗种子'
    source: '据 AgriSuperManual.cs:5,17；AgriSuperRules.cs:35-46,61-77,97-121；AgriSuperCrops.cs:179-190'
  - type: 'auto-water'
    text: '种在Ⅴ级终端的集成农场里时，只要自动供水开着、容器里现有的又全是纯水，农场会自己从水模块往培养容器补纯水并填到设定的补水比例；这是三种超科技作物里唯一能自动补水的一种'
    source: '据 AgriFarm.cs:6252-6270,3314-3322'
sources:
  - source: '种植收获'
    detail: '用星髓兰种子在水培装置里种出，成熟时按健康度最多一次收 6 株并返还 1 颗种子（据 AgriSuperRules.cs:61-77；AgriSuperCrops.cs:179-190）'
related:
  - 'star_marrow_orchid_seed'
  - 'mimic_flower'
  - 'mimic_flower_seed'
  - 'fate_wheel_fruit'
notes: '每朵花各自记着一份基因，所以同名也不能堆叠，名称后面会跟上一个「· 基因名」（据 AgriSuperCrops.cs:136-140）。产物只按标准尺寸生成，不能像普通作物那样分出小、大、巨大规格；花本身也不是食物，只有记录与育种两种用途（据 AgriSuperManual.cs:5,17）。'
---
