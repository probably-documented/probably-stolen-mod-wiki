---
item_id: 'agri_perfume_10'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'craft'
    text: '在香水制作机（agri_scent_blender）一排的三个香料位各放 1 份香料，开机后每排产 1 瓶、耗电 16；可用排数为 1 加化学模组数（最多 5 排）。混出的香气达到 花朵 2、辛辣 3、烟熏 3 才会定成这一款，目标偏门，通常要靠精加工调整'
    source: '据 AgriPerfumeMachines.cs:41,117,127,135-204,391、AgriPerfumeRules.cs:35-47'
  - type: 'use'
    text: '营业中放进可激活槽位喷一次：幸运加 50，持续 3 天（当天起算到第 3 天）；同类只取最高，不叠加，当前幸运已高于 50 时用不了'
    source: '据 AgriPerfumeWorld.cs:221-223,266-268、AgriPerfumeWorldState.cs:32-50、AgriPerfumeDescriptions.cs:9'
  - type: 'sell'
    text: '作为奢侈品上架出售；实际价值按品质倍率算，瓶里还剩几次使用就只值几次的钱（每次为满值的五分之一）'
    source: '据 AgriPerfumeItems.cs:132,175-205、AgriPerfumeRules.cs:267-288'
sources:
  - source: '香水制作机混调'
    detail: '三份香料依次反应：先左两格、再与第三格；同类香气取高值后按反应改写。目标是 花朵 2、辛辣 3、烟熏 3（据 AgriPerfumeRules.cs:107-127,129-214）'
  - source: '品质与定价'
    detail: '数据价格 780 是基础品质的标价；香气恰好等于目标为完美（1.5 倍），只多不少为纯净（1.25 倍），混进目标之外的类别就掉回基础（腐烂再减半）。同时满足多款目标时取最复杂、基础价最高的那款（据 AgriPerfumeRules.cs:216-240,267-288）'
  - source: '走私品'
    detail: '成品带走私品标记（等级 2），上架和携带都要留意搜查（据 AgriPerfumeDescriptions.cs:19-26、AgriPerfumeItems.cs:128-131）'
related:
  - 'agri_scent_magnet_flower_powder'
  - 'agri_scent_nightmare_cap_essence'
  - 'agri_perfume_9'
  - 'agri_perfume_8'
  - 'agri_scent_blender'
notes: '觅梦向，基础价 780，属于走私品。幸运是拾光的两倍半，喷一次覆盖三天；幸运只在当天剩余时间里起作用，隔夜不会补算。'
---
