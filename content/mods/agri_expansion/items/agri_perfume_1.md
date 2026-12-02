---
item_id: 'agri_perfume_1'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'craft'
    text: '在香水制作机（agri_scent_blender）一排的三个香料位各放 1 份香料，开机后每排产 1 瓶、耗电 16；可用排数为 1 加化学模组数（最多 5 排）。混出的香气达到 果实 3、蜜甜 2 才会定成这一款'
    source: '据 AgriPerfumeMachines.cs:41,117,127,135-204,391、AgriPerfumeRules.cs:35-38'
  - type: 'use'
    text: '营业中放进可激活槽位，对一位会用预算的顾客喷一次：把当前顾客的初始预算提高 50%（预算档次 0 提到 50），一次来访只能用一次；顾客不用预算或预算档次已到 50 时用不了'
    source: '据 AgriPerfumeEffects.cs:152-157,209-236、AgriPerfumeItems.cs:135、AgriPerfumeDescriptions.cs:7'
  - type: 'sell'
    text: '作为奢侈品上架出售；实际价值按品质倍率算，瓶里还剩几次使用就只值几次的钱（每次为满值的五分之一）'
    source: '据 AgriPerfumeItems.cs:132,175-205、AgriPerfumeRules.cs:267-288'
sources:
  - source: '香水制作机混调'
    detail: '三份香料依次反应：先左两格、再与第三格；同类香气取高值后按反应改写。目标是 果实 3、蜜甜 2（据 AgriPerfumeRules.cs:107-127,129-214）'
  - source: '品质与定价'
    detail: '数据价格 340 是基础品质的标价；香气恰好等于目标为完美（1.5 倍），只多不少为纯净（1.25 倍），混进目标之外的类别就掉回基础（腐烂再减半）。同时满足多款目标时取最复杂、基础价最高的那款（据 AgriPerfumeRules.cs:216-240,267-288）'
related:
  - 'agri_scent_wagua_essence'
  - 'agri_scent_wagua_paste'
  - 'agri_scent_wine_berry_essence'
  - 'agri_perfume_7'
  - 'agri_scent_blender'
notes: '甜果向，基础价 340。预算加成直接抬顾客的消费上限，适合在客人钱不够买大件时用；同一访客第二次喷不会再生效。'
---
