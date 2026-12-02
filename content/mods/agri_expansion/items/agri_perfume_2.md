---
item_id: 'agri_perfume_2'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'craft'
    text: '在香水制作机（agri_scent_blender）一排的三个香料位各放 1 份香料，开机后每排产 1 瓶、耗电 16；可用排数为 1 加化学模组数（最多 5 排）。混出的香气达到 木质 3、烟熏 2 才会定成这一款'
    source: '据 AgriPerfumeMachines.cs:41,117,127,135-204,391、AgriPerfumeRules.cs:35-39'
  - type: 'use'
    text: '营业中放进可激活槽位，对当前顾客喷一次：其所属阵营的声望加 5，一次来访只能用一次；要求这一访还没用过同效，并且玩家已与该阵营有过声望记录'
    source: '据 AgriPerfumeEffects.cs:164-169,215-219、AgriPerfumeItems.cs:135、AgriPerfumeDescriptions.cs:7'
  - type: 'sell'
    text: '作为奢侈品上架出售；实际价值按品质倍率算，瓶里还剩几次使用就只值几次的钱（每次为满值的五分之一）'
    source: '据 AgriPerfumeItems.cs:132,175-205、AgriPerfumeRules.cs:267-288'
sources:
  - source: '香水制作机混调'
    detail: '三份香料依次反应：先左两格、再与第三格；同类香气取高值后按反应改写。目标是 木质 3、烟熏 2（据 AgriPerfumeRules.cs:107-127,129-214）'
  - source: '品质与定价'
    detail: '数据价格 380 是基础品质的标价；香气恰好等于目标为完美（1.5 倍），只多不少为纯净（1.25 倍），混进目标之外的类别就掉回基础（腐烂再减半）。同时满足多款目标时取最复杂、基础价最高的那款（据 AgriPerfumeRules.cs:216-240,267-288）'
related:
  - 'agri_scent_dryland_thorn_paste'
  - 'agri_scent_coffee_bean_powder'
  - 'agri_perfume_8'
  - 'agri_perfume_11'
  - 'agri_scent_blender'
notes: '干木向，基础价 380。声望是刷阵营关系的稳定来源，但必须先在那个阵营有过声望记录才能用；对没有声望记录的阵营第一次打交道时喷不出来。'
---
