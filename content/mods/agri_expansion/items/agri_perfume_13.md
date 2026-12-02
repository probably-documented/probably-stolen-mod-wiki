---
item_id: 'agri_perfume_13'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'blend'
    text: '在香水制作机同一排按左→右投入三份香料,把香气凑到验收下限 蜜甜 5／木质 3／烟熏 3,过夜出一瓶;每轮耗电 16,每排 1 瓶,每件化学模组多开一排(最多 5 排)。验收下限之外的杂味会把品质压回基础档'
    source: '据 AgriPerfumeRules.cs:35-63、AgriPerfumeMachines.cs:41,117,125-219、AgriPerfumeRules.cs:229-240'
  - type: 'activate'
    text: '放进快捷栏或柜台槽位激活,把期限设成当天+3:此后 3 夜里新添的犯罪积累一律减半,旧的犯罪记录不倒扣。不必对着顾客,营业日随时可用;每次扣 1 次,每瓶 5 次,用完不留空瓶'
    source: '据 AgriPerfumeWorld.cs:272-274,288-303、AgriPerfumeWorldState.cs:52-55,91-96、AgriPerfumeEffects.cs:182-193,239-247'
  - type: 'limit'
    text: '随时可用、没有前置条件;重复使用只把 3 夜期限重设,效果不叠加,也没有更弱的同类可续期这回事。减半按每笔新犯罪先加余数再整除 2,零头留到下一笔'
    source: '据 AgriPerfumeWorld.cs:230-231、AgriPerfumeWorldState.cs:91-96、AgriPerfumeManualText.cs:46'
sources:
  - source: '香水制作机合成'
    detail: '唯一入手途径:配出 蜜甜 5／木质 3／烟熏 3 的香气档案,定款为醉乡香水;出厂价 820,纯净／完美品质按 1.25／1.5 倍估价(820／1025／1230)(据 AgriPerfumeRules.cs:28-33,35-63,216-272、AgriPerfumeItems.cs:26-29)'
  - source: '说明书验收单第 7 页「幸运与隐踪」'
    detail: '摘要写作「新增犯罪减半,3夜;续期」,并说明「醉乡只管新添的犯罪积累,不倒扣旧账;多喷只续期限」(据 AgriPerfumeManualText.cs:12,23-38,46)'
related:
  - 'agri_scent_blender'
  - 'agri_scent_golden_ear_paste'
  - 'agri_scent_dryland_thorn_paste'
  - 'agri_scent_coffee_bean_powder'
  - 'agri_perfume_8'
  - 'agri_perfume_11'
  - 'agri_perfume_17'
notes: '带 2 级违禁标记(据 AgriPerfumeDescriptions.cs:19-26、AgriPerfumeItems.cs:128-131)。蜜甜与木质可由黄金穗油膏(蜜甜3/木质2)、厚荚豆油膏(蜜甜2/木质2)、旱地荆藤油膏(木质3/烟熏2)一类原料凑,配方不唯一(据 AgriPerfumeCatalog.cs:14,37、AgriPerfumeManualText.cs:46)。'
---
