---
item_id: 'agri_scent_wine_berry_essence'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'craft'
    text: '把带 BERRY_CONDITION_INT 且数值大于 0 的荧光莓放进萃取机（agri_scent_extractor）的原料栏，点启动；每份作物按规格加 5／10／20／30 点进度，同一作物的进度累计到 100 就产出 1 份精华，余数留在机器里，加工即时、不耗电'
    source: '据 AgriPerfumeProcessor.cs:260,294-341、AgriPerfumeItems.cs:284-289、AgriPerfumeRules.cs:102-105'
  - type: 'refine'
    text: '萃取机切到「精加工」并放一桶酸液：每份成品消耗 10mL 酸液，可指定一种香气直接去掉（至少得剩一类香气）；精加工出的精华香气单独记录，和普通精华分开堆叠'
    source: '据 AgriPerfumeProcessor.cs:66-76,242-265,302-336、AgriPerfumeRules.cs:242-265、AgriPerfumeItems.cs:79'
  - type: 'craft'
    text: '作为香水制作机（agri_scent_blender）的香料投入：每排三个香料位各收 1 份香料原料，每瓶消耗每格 1 份'
    source: '据 AgriPerfumeMachines.cs:391,142-173、AgriPerfumeCatalog.cs:56'
sources:
  - source: '荧光莓加工'
    detail: '荧光莓在萃取机里做成精华（同一作物在干燥机出粉末、润化机出油膏）；100 点进度出 1 份，规格越大每份加得越多。荧光莓必须带有大于 0 的 BERRY_CONDITION_INT，否则机器不收（据 AgriPerfumeProcessor.cs:260,294-341、AgriPerfumeItems.cs:284-289）'
  - source: '精加工改香'
    detail: '精加工只用酸液，10mL 一份；去掉指定香气后其余香气不变，所以常用来削掉多余类别、把成品推向某一款的目标组合（据 AgriPerfumeProcessor.cs:66-76,260,304-336、AgriPerfumeRules.cs:242-265）'
related:
  - 'agri_scent_wine_berry_powder'
  - 'agri_scent_wine_berry_paste'
  - 'agri_scent_extractor'
  - 'agri_scent_blender'
  - 'agri_perfume_1'
notes: '香气为 花朵 2、果实 3（数据描述即香气值）。数据价格 30 是所有香料原料的统一标价，不随香气浮动；一份精华要用掉约十份普通规格的荧光莓。'
---
