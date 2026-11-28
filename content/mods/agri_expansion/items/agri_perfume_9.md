---
item_id: 'agri_perfume_9'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'craft'
    text: '在香水制作机（agri_scent_blender）一排的三个香料位各放 1 份香料，开机后每排产 1 瓶、耗电 16；可用排数为 1 加化学模组数（最多 5 排）。混出的香气达到 花朵 2、青草 3、蜜甜 2 才会定成这一款'
    source: '据 AgriPerfumeMachines.cs:41,117,127,135-204,391、AgriPerfumeRules.cs:35-46'
  - type: 'use'
    text: '营业中放进可激活槽位喷一次：幸运加 20，持续 3 天（当天起算到第 3 天）；同类只取最高，不叠加，当前幸运已高于 20 时用不了'
    source: '据 AgriPerfumeWorld.cs:221-223,266-268、AgriPerfumeWorldState.cs:32-50、AgriPerfumeDescriptions.cs:9'
  - type: 'sell'
    text: '作为奢侈品上架出售；实际价值按品质倍率算，瓶里还剩几次使用就只值几次的钱（每次为满值的五分之一）'
    source: '据 AgriPerfumeItems.cs:132,175-205、AgriPerfumeRules.cs:267-288'
sources:
  - source: '香水制作机混调'
    detail: '三份香料依次反应：先左两格、再与第三格；同类香气取高值后按反应改写。目标是 花朵 2、青草 3、蜜甜 2（据 AgriPerfumeRules.cs:107-127,129-214）'
  - source: '品质与定价'
    detail: '数据价格 580 是基础品质的标价；香气恰好等于目标为完美（1.5 倍），只多不少为纯净（1.25 倍），混进目标之外的类别就掉回基础（腐烂再减半）。同时满足多款目标时取最复杂、基础价最高的那款（据 AgriPerfumeRules.cs:216-240,267-288）'
related:
  - 'agri_scent_wine_berry_paste'
  - 'agri_scent_broadleaf_essence'
  - 'agri_perfume_0'
  - 'agri_perfume_10'
  - 'agri_scent_blender'
notes: '拾光向，基础价 580。幸运只影响当天随后的判定，重复喷会刷新到第 3 天但不叠加；幸运已是 50 时拾光根本用不了，先用拾光再用觅梦则能把 20 换成 50。'
---
