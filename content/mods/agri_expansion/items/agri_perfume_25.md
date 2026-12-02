---
item_id: 'agri_perfume_25'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'blend'
    text: '在香水制作机同一排按左→右投入三份香料,把香气凑到验收下限 花朵 2／果实 3／辛辣 3／金属 2,过夜出一瓶;每轮耗电 16,每排 1 瓶,每件化学模组多开一排(最多 5 排)。验收下限之外的味道会把品质压回基础档'
    source: '据 AgriPerfumeRules.cs:35-63、AgriPerfumeMachines.cs:41,117,125-219、AgriPerfumeRules.cs:229-240'
  - type: 'activate'
    text: '营业日激活使用,请杰克逊博士明天额外来访售货一次:次日生成顾客时额外加入一名发明家客。不必对着顾客,每次扣 1 次,每瓶 5 次,用完不留空瓶'
    source: '据 AgriPerfumeWorld.cs:195-196,305-320,367-375、AgriPerfumeWorldState.cs:57-65、AgriPerfumeEffects.cs:182-193,239-247'
  - type: 'limit'
    text: '要先结识杰克逊博士(存档记录 isJacksonIntroduced)才能喷;每天只加请一次,明天已约过时按钮不可用。几位不同的供货人可以一起请,原来排好的来访不会取消'
    source: '据 AgriPerfumeWorld.cs:195-196,243-247、AgriPerfumeManualText.cs:46、AgriPerfumeItems.cs:135'
sources:
  - source: '香水制作机合成'
    detail: '唯一入手途径:配出 花朵 2／果实 3／辛辣 3／金属 2 的香气档案,定款为彩霞·百闻香水;出厂价 1200,是全系列最贵的一款,纯净／完美品质按 1.25／1.5 倍估价(1200／1500／1800)(据 AgriPerfumeRules.cs:28-33,35-63,216-272、AgriPerfumeItems.cs:26-29)'
  - source: '说明书验收单第 10 页「彩霞供货(二)」'
    detail: '摘要写作「已结识的博士明日加访售货」,并说明彩霞系列只请得来已经结识的供货人(据 AgriPerfumeManualText.cs:12,23-38,46)'
related:
  - 'agri_scent_blender'
  - 'agri_scent_magnet_flower_powder'
  - 'agri_scent_redpulp_paste'
  - 'agri_scent_acid_pod_powder'
  - 'agri_scent_plasma_leaf_essence'
  - 'agri_perfume_19'
  - 'agri_perfume_22'
notes: '本款不是违禁品(据 AgriPerfumeDescriptions.cs:19-26)。加访客走 CreateInventor 而非退休商人,标识为 agri_perfume_guest_25(据 AgriPerfumeWorld.cs:149-152,305-320)。花朵与金属可由磁流花粉末(花朵2/金属1)、果实可由赤瓤果油膏(果实3/蜜甜1)、辛辣可由酸囊果粉末(果实2/辛辣2)一类原料凑,配方不唯一(据 AgriPerfumeCatalog.cs:11,27,30、AgriPerfumeManualText.cs:46)。'
---
