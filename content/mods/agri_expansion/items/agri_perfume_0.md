---
item_id: 'agri_perfume_0'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'craft'
    text: '在香水制作机（agri_scent_blender）一排的三个香料位各放 1 份香料，开机后每排产 1 瓶、耗电 16；可用排数为 1 加化学模组数（最多 5 排）。混出的香气达到 花朵 3、青草 2 才会定成这一款'
    source: '据 AgriPerfumeMachines.cs:41,117,127,135-204,391、AgriPerfumeRules.cs:35-37'
  - type: 'use'
    text: '营业中放进可激活槽位，对一位香水影响仍为 0、且本轮交易加成还不到 15 的顾客喷一次：本轮与该顾客的交易收益提高 15%，一次来访只能用一次，整瓶 5 次'
    source: '据 AgriPerfumeEffects.cs:126-149,182-208、AgriPerfumeItems.cs:135、AgriPerfumeDescriptions.cs:7'
  - type: 'sell'
    text: '作为奢侈品上架出售；实际价值按品质倍率算，瓶里还剩几次使用就只值几次的钱（每次为满值的五分之一）'
    source: '据 AgriPerfumeItems.cs:132,175-205、AgriPerfumeRules.cs:267-288'
sources:
  - source: '香水制作机混调'
    detail: '三份香料依次反应：先左两格、再与第三格，反应有中和、衬托、融合、叠加、冲突（冲突会腐烂）；同类香气取高值后按反应改写。目标是 花朵 3、青草 2，多出任何别的香气都不影响款式，只影响品质（据 AgriPerfumeRules.cs:107-127,129-214）'
  - source: '品质与定价'
    detail: '数据价格 300 是基础品质的标价；香气恰好等于目标为完美（1.5 倍），只多不少为纯净（1.25 倍），混进目标之外的类别就掉回基础（原价，腐烂再减半）。同时满足多款目标时取最复杂、基础价最高的那款（据 AgriPerfumeRules.cs:216-240,267-288）'
related:
  - 'agri_scent_magnet_flower_paste'
  - 'agri_scent_broadleaf_essence'
  - 'agri_perfume_6'
  - 'agri_perfume_9'
  - 'agri_scent_blender'
notes: '花香向的入门款，基础价 300。目标偏低，基础香料很容易凑出，但也容易同时满足更贵的款式而被判成别的香水；想要稳定出货，先把多余香气用萃取机的酸液精加工去掉。'
---
