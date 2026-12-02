---
item_id: 'agri_perfume_12'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'blend'
    text: '在香水制作机同一排按左→右投入三份香料,把香气凑到验收下限 花朵 3／青草 3／果实 2,过夜出一瓶;每轮耗电 16,每排 1 瓶,每件化学模组多开一排(最多 5 排,不另加电耗)。多出验收下限之外的味道不影响定款,但品质会被压回基础档'
    source: '据 AgriPerfumeRules.cs:35-63、AgriPerfumeMachines.cs:41,117,125-219、AgriPerfumeRules.cs:229-240'
  - type: 'activate'
    text: '放进快捷栏或柜台槽位后激活使用,直接把当前调查进度减 20 点,最低减到 0;不必对着顾客,营业日随时可喷。每次消耗 1 次使用次数,每瓶 5 次,用完不留空瓶'
    source: '据 AgriPerfumeWorld.cs:269-271、AgriPerfumeEffects.cs:132-135,182-193,239-247、AgriPerfumeItems.cs:133-141'
  - type: 'limit'
    text: '只在调查进度大于 0 时按钮才可用,减到 0 后喷不出去;已经登门的执法人员不会因此当场离开。减少量按次结算,不与其它款的削减叠加成额外效果'
    source: '据 AgriPerfumeWorld.cs:224-229、AgriPerfumeManualText.cs:46'
sources:
  - source: '香水制作机合成'
    detail: '唯一入手途径:把三份香料按顺序配出 花朵 3／青草 3／果实 2 的香气档案,定款为忘忧香水;出厂价 860,纯净品质按 1.25 倍、完美品质按 1.5 倍估价(860／1075／1290)(据 AgriPerfumeRules.cs:28-33,35-63,216-272、AgriPerfumeItems.cs:26-29)'
  - source: '说明书验收单第 7 页「幸运与隐踪」'
    detail: '列出本款的香气下限与摘要「调查进度－20;可连用」,并注明每瓶 5 次(据 AgriPerfumeManualText.cs:12,23-38,46)'
related:
  - 'agri_scent_blender'
  - 'agri_scent_magnet_flower_essence'
  - 'agri_scent_crisp_gourd_essence'
  - 'agri_perfume_8'
  - 'agri_perfume_11'
  - 'agri_perfume_13'
notes: '带 2 级违禁标记(据 AgriPerfumeDescriptions.cs:19-26、AgriPerfumeItems.cs:128-131)。验收下限里的花朵与果实可由磁流花精华(花朵3/果实1/金属2)、脆节瓜精华(青草3/果实1)一类原料凑,配方不唯一,说明书只给下限不给原料清单(据 AgriPerfumeCatalog.cs:16,29、AgriPerfumeManualText.cs:46)。品质只影响估价,不改变削减量。'
---
