---
item_id: 'agri_perfume_24'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'blend'
    text: '在香水制作机同一排按左→右投入三份香料,把香气凑到验收下限 青草 2／木质 4／烟熏 3／金属 2,过夜出一瓶;每轮耗电 16,每排 1 瓶,每件化学模组多开一排(最多 5 排)。验收下限之外的味道会把品质压回基础档'
    source: '据 AgriPerfumeRules.cs:35-63、AgriPerfumeMachines.cs:41,117,125-219、AgriPerfumeRules.cs:229-240'
  - type: 'activate'
    text: '营业日激活使用,约废品商人明天额外来访一次:次日生成顾客时额外加入一名废品商人客。不必对着顾客,每次扣 1 次,每瓶 5 次,用完不留空瓶'
    source: '据 AgriPerfumeWorld.cs:305-320,367-375、AgriPerfumeWorldState.cs:57-65、AgriPerfumeEffects.cs:182-193,239-247'
  - type: 'limit'
    text: '要已经结识这位供货人才能喷:废品出身直接可用,其它出身需先解锁 NetworkUpgrade.IsRuinedMachineUnlocked;同一位供货人每天只加请一次,明天已约过同一位时按钮不可用。几位不同的供货人可以一起请,原来排好的来访不会取消'
    source: '据 AgriPerfumeWorld.cs:189-194,243-247、AgriPerfumeManualText.cs:46、AgriPerfumeItems.cs:135'
sources:
  - source: '香水制作机合成'
    detail: '唯一入手途径:配出 青草 2／木质 4／烟熏 3／金属 2 的香气档案,定款为彩霞·锈迹香水;出厂价 900,纯净／完美品质按 1.25／1.5 倍估价(900／1125／1350)(据 AgriPerfumeRules.cs:28-33,35-63,216-272、AgriPerfumeItems.cs:26-29)'
  - source: '说明书验收单第 10 页「彩霞供货(二)」'
    detail: '摘要写作「已结识的废品商人明日加访」,并说明彩霞系列只请得来已经结识的供货人(据 AgriPerfumeManualText.cs:12,23-38,46)'
related:
  - 'agri_scent_blender'
  - 'agri_scent_fillerweed_powder'
  - 'agri_scent_dryland_thorn_paste'
  - 'agri_scent_coffee_bean_powder'
  - 'agri_scent_alkali_plant_powder'
  - 'agri_perfume_21'
  - 'agri_perfume_25'
notes: '本款不是违禁品(据 AgriPerfumeDescriptions.cs:19-26)。青草与木质可由填料草粉末(青草3/木质1)、木质与烟熏可由旱地荆藤油膏(木质3/烟熏2)、金属可由碱蓬粉末(青草2/金属2)一类原料凑,配方不唯一(据 AgriPerfumeCatalog.cs:32,37,52、AgriPerfumeManualText.cs:46)。加访客由 StoreClientListSpec.CreateRetiredJunker 生成,标识为 agri_perfume_guest_24(据 AgriPerfumeWorld.cs:149-152,307-318)。'
---
