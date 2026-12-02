---
item_id: 'agri_perfume_18'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'blend'
    text: '在香水制作机同一排按左→右投入三份香料,把香气凑到验收下限 花朵 2／辛辣 2／烟熏 3,过夜出一瓶;每轮耗电 16,每排 1 瓶,每件化学模组多开一排(最多 5 排)。验收下限之外的味道会把品质压回基础档'
    source: '据 AgriPerfumeRules.cs:35-63、AgriPerfumeMachines.cs:41,117,125-219、AgriPerfumeRules.cs:229-240'
  - type: 'activate'
    text: '营业日激活使用,把明天的客源偏向设为革命阵营:次日生成顾客时,在场的普通顾客逐位按 RNG.Roll(80) 判定替换成革命阵营普通客,另外固定加 1 名革命阵营顾客。不必对着顾客,每次扣 1 次,每瓶 5 次'
    source: '据 AgriPerfumeWorld.cs:44-54,279-282,345-365、AgriPerfumeEffects.cs:182-193,239-247'
  - type: 'limit'
    text: '明天已经排了同一款时按钮不可用;改喷另一款阵营香水会整组替换,只留最后一种,不叠加。每瓶 5 次,用完不留空瓶'
    source: '据 AgriPerfumeWorld.cs:236-241、AgriPerfumeManualText.cs:46、AgriPerfumeItems.cs:135'
sources:
  - source: '香水制作机合成'
    detail: '唯一入手途径:配出 花朵 2／辛辣 2／烟熏 3 的香气档案,定款为新光香水;出厂价 660,纯净／完美品质按 1.25／1.5 倍估价(660／825／990)(据 AgriPerfumeRules.cs:28-33,35-63,216-272、AgriPerfumeItems.cs:26-29)'
  - source: '说明书验收单第 8 页「街区客群」'
    detail: '摘要写作「明日革命顾客＋1,普通客偏向该阵营」,并说明阵营香水之间只保留最后一种(据 AgriPerfumeManualText.cs:12,23-38,46)'
related:
  - 'agri_scent_blender'
  - 'agri_scent_magnet_flower_powder'
  - 'agri_scent_nightmare_cap_powder'
  - 'agri_scent_coffee_bean_paste'
  - 'agri_perfume_14'
  - 'agri_perfume_15'
  - 'agri_perfume_17'
notes: '带 2 级违禁标记(据 AgriPerfumeDescriptions.cs:19-26、AgriPerfumeItems.cs:128-131)。普通客替换判定写作 RNG.Roll(80),语义待补充(据 AgriPerfumeWorld.cs:355)。花朵可由磁流花粉末(花朵2/金属1)、辛辣与烟熏可由梦魇帽菇粉末(辛辣2/烟熏3)、咖啡豆油膏(蜜甜2/木质1/烟熏2)一类原料凑,配方不唯一(据 AgriPerfumeCatalog.cs:27,48,51、AgriPerfumeManualText.cs:46)。'
---
