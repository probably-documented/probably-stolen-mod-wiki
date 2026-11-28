---
item_id: 'agri_scent_broadleaf_powder'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'process'
    text: '放进干燥机(agri_scent_dryer)的原料区,投入阔叶菜任意规格,按每件小／标准／大／巨大分别累计 5／10／20／30 点进度,满 100 点产出 1 份粉末,多出的进度留在机器里等下一份;即时处理、不耗电。原料区只收能产出阔叶菜粉末的作物(即阔叶菜各规格),别的作物放不进去'
    source: '据 AgriPerfumeProcessor.cs:94-137,192,260,294-342、AgriPerfumeRules.cs:102-105、AgriPerfumeMachines.cs:224-228'
  - type: 'blend'
    text: '拿到香水制作机(agri_scent_blender)当混香原料:一排三个槽各放一份香料,启动后每排出一瓶香水,每轮耗电 16,隔夜／涡轮推进;化学模组决定开放几排(最多 5 排,每排 1 瓶)。粉末是形态 0,与另一份粉末同排「无反应」,与油膏「中和」(同一香气只留差值),与精华多为「衬托」'
    source: '据 AgriPerfumeMachines.cs:104-117,125-219,316-379、AgriPerfumeRules.cs:107-127'
  - type: 'stack'
    text: '属于 MATERIAL,占 2×2 格,基准价 30;只有同名、香气配比相同、且精加工状态一致的粉末才能叠放,用精加工改过配比的会单独占一格'
    source: '据 AgriPerfumeItems.cs:72-79,93-101'
sources:
  - source: '干燥机加工'
    detail: '由阔叶菜在干燥机里处理而成,每 100 点进度产 1 份,阔叶菜的小／标准／大／巨大分别贡献 5／10／20／30 点(据 AgriPerfumeCatalog.cs:9、AgriPerfumeRules.cs:102-105、AgriPerfumeProcessor.cs:294-316)'
  - source: '售价'
    detail: '所有香水原料统一 30,与作物规格无关(据 AgriPerfumeItems.cs:77)'
related:
  - 'broadleaf'
  - 'broadleaf_l'
  - 'broadleaf_xl'
  - 'agri_scent_broadleaf_essence'
  - 'agri_scent_dryer'
  - 'agri_scent_blender'
notes: '香气是青草 2、木质 1;游戏内说明只写「香水工艺原料。粉末A」。阔叶菜在香水工艺里只有粉末与精华两种形态,没有油膏;粉末也不支持精加工,只有油膏／精华能改配比(据 AgriPerfumeCatalog.cs:9-10、AgriPerfumeItems.cs:103-107、AgriPerfumeProcessor.cs:40-49,163-173)。'
---
