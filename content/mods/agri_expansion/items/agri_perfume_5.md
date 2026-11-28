---
item_id: 'agri_perfume_5'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'craft'
    text: '在香水制作机（agri_scent_blender）一排的三个香料位各放 1 份香料，开机后每排产 1 瓶、耗电 16；可用排数为 1 加化学模组数（最多 5 排）。混出的香气达到 辛辣 3、金属 5 才会定成这一款'
    source: '据 AgriPerfumeMachines.cs:41,117,127,135-204,391、AgriPerfumeRules.cs:35-42'
  - type: 'use'
    text: '营业中放进可激活槽位，对一位正在出售货物的顾客喷一次：按本访已记录的货单刷新他摊位上的货，一次来访只能用一次；顾客不在卖货、关了常规出售或本访已刷新过时用不了'
    source: '据 AgriPerfumeEffects.cs:170-176,220-228,359-422、AgriPerfumeItems.cs:135、AgriPerfumeDescriptions.cs:7'
  - type: 'sell'
    text: '作为奢侈品上架出售；实际价值按品质倍率算，瓶里还剩几次使用就只值几次的钱（每次为满值的五分之一）'
    source: '据 AgriPerfumeItems.cs:132,175-205、AgriPerfumeRules.cs:267-288'
sources:
  - source: '香水制作机混调'
    detail: '三份香料依次反应：先左两格、再与第三格；同类香气取高值后按反应改写。目标是 辛辣 3、金属 5，金属要堆到 5（据 AgriPerfumeRules.cs:107-127,129-214）'
  - source: '品质与定价'
    detail: '数据价格 500 是基础品质的标价；香气恰好等于目标为完美（1.5 倍），只多不少为纯净（1.25 倍），混进目标之外的类别就掉回基础（腐烂再减半）。同时满足多款目标时取最复杂、基础价最高的那款（据 AgriPerfumeRules.cs:216-240,267-288）'
  - source: '走私品'
    detail: '成品带走私品标记（等级 2），上架和携带都要留意搜查（据 AgriPerfumeDescriptions.cs:19-26、AgriPerfumeItems.cs:128-131）'
related:
  - 'agri_scent_dryland_thorn_paste'
  - 'agri_scent_iron_fruit_powder'
  - 'agri_scent_plasma_leaf_essence'
  - 'agri_perfume_16'
  - 'agri_scent_blender'
notes: '冷铬向，基础价 500，属于走私品。刷新货架只是把本访开始时看到的货重新摆一遍，不会凭空多出新的货源，所以价值取决于顾客原本的存货。'
---
