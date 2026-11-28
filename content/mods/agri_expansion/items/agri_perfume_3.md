---
item_id: 'agri_perfume_3'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'craft'
    text: '在香水制作机（agri_scent_blender）一排的三个香料位各放 1 份香料，开机后每排产 1 瓶、耗电 16；可用排数为 1 加化学模组数（最多 5 排）。混出的香气达到 花朵 5、果实 3、蜜甜 2 才会定成这一款，目标较高，通常要用精加工把对应香气抬高'
    source: '据 AgriPerfumeMachines.cs:41,117,127,135-204,391、AgriPerfumeRules.cs:35-40'
  - type: 'use'
    text: '营业中放进可激活槽位，对当前顾客喷一次：本轮与该顾客的交易收益提高 30%，一次来访只能用一次；本轮交易加成已经到 30 时用不了'
    source: '据 AgriPerfumeEffects.cs:150-151,203-208、AgriPerfumeItems.cs:135、AgriPerfumeDescriptions.cs:7'
  - type: 'sell'
    text: '作为奢侈品上架出售；实际价值按品质倍率算，瓶里还剩几次使用就只值几次的钱（每次为满值的五分之一）'
    source: '据 AgriPerfumeItems.cs:132,175-205、AgriPerfumeRules.cs:267-288'
sources:
  - source: '香水制作机混调'
    detail: '三份香料依次反应：先左两格、再与第三格；同类香气取高值后按反应改写。目标是 花朵 5、果实 3、蜜甜 2，花朵要堆到 5，单靠未精加工的基础香料很难凑齐（据 AgriPerfumeRules.cs:107-127,129-214）'
  - source: '品质与定价'
    detail: '数据价格 420 是基础品质的标价；香气恰好等于目标为完美（1.5 倍），只多不少为纯净（1.25 倍），混进目标之外的类别就掉回基础（腐烂再减半）。同时满足多款目标时取最复杂、基础价最高的那款（据 AgriPerfumeRules.cs:216-240,267-288）'
  - source: '走私品'
    detail: '成品带走私品标记（等级 2），上架和携带都要留意搜查（据 AgriPerfumeDescriptions.cs:19-26、AgriPerfumeItems.cs:128-131）'
related:
  - 'agri_scent_magnet_flower_paste'
  - 'agri_scent_redpulp_paste'
  - 'agri_perfume_0'
  - 'agri_perfume_4'
  - 'agri_scent_blender'
notes: '晚宴向，基础价 420，属于走私品。交易加成和顾客当前的香水影响挂钩，同一访客先喷温室花露再喷晚宴不会叠加，只会被后一次覆盖到 30。'
---
