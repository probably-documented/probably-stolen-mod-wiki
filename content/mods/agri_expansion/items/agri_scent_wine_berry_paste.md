---
item_id: 'agri_scent_wine_berry_paste'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'craft'
    text: '把带 BERRY_CONDITION_INT 且数值大于 0 的荧光莓放进润化机（agri_scent_softener）的原料栏，点启动；每份作物按规格加 5／10／20／30 点进度，同一作物的进度累计到 100 就产出 1 份油膏，余数留在机器里，加工即时、不耗电'
    source: '据 AgriPerfumeProcessor.cs:260,294-341、AgriPerfumeItems.cs:284-289、AgriPerfumeRules.cs:102-105'
  - type: 'refine'
    text: '润化机切到「精加工」并放一桶碱液：每份成品消耗 10mL 碱液，可指定一种香气提升或降低一级（不能降到没有香气）；精加工出的油膏香气单独记录，和普通油膏分开堆叠'
    source: '据 AgriPerfumeProcessor.cs:66-76,242-265,302-336、AgriPerfumeRules.cs:242-265、AgriPerfumeItems.cs:79'
  - type: 'craft'
    text: '作为香水制作机（agri_scent_blender）的香料投入：每排三个香料位各收 1 份香料原料，每瓶消耗每格 1 份'
    source: '据 AgriPerfumeMachines.cs:391,142-173、AgriPerfumeCatalog.cs:55'
sources:
  - source: '荧光莓加工'
    detail: '荧光莓在润化机里做成油膏（同一作物在干燥机出粉末、萃取机出精华）；100 点进度出 1 份，规格越大每份加得越多。荧光莓必须带有大于 0 的 BERRY_CONDITION_INT，否则机器不收（据 AgriPerfumeProcessor.cs:260,294-341、AgriPerfumeItems.cs:284-289）'
  - source: '精加工改香'
    detail: '精加工只用碱液，10mL 一份；改的是指定一类香气的等级，不改变原料形态。普通工艺不消耗液体（据 AgriPerfumeProcessor.cs:66-76,260,304-336）'
related:
  - 'agri_scent_wine_berry_powder'
  - 'agri_scent_wine_berry_essence'
  - 'agri_scent_softener'
  - 'agri_scent_blender'
  - 'agri_perfume_9'
notes: '香气为 花朵 2、果实 1、蜜甜 2（数据描述即香气值）。数据价格 30 是所有香料原料的统一标价，不随香气浮动；一份油膏要用掉约十份普通规格的荧光莓，先确认莓果够用。'
---
