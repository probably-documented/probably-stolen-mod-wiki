---
item_id: 'gf_emperor_red_crab_roe'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'eat'
    text: '未受精的蟹卵是普通食物，热量 60 千卡；不是医疗鱼卵（roeIsMedical=false），没有治疗效果'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-24'
  - type: 'process'
    text: '受精后（FISH_FERTILIZED_TAG）放进养殖设备可孵出帝王赤甲蟹鱼苗，并把亲本品级按 25% 升 / 50% 平 / 25% 降传给后代'
    source: '据 TackleShop/NativeFishFarmRuntime.cs:104-140; TackleShop/FishingQualityRuntime.cs:109-111'
  - type: 'sell'
    text: '单枚基础价 30 信用点，可当食材卖掉'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:11'
  - type: 'limit'
    text: '帝王赤甲蟹 BreedChance=0、EggGramsPerNight=0，终端档案标「不可繁殖」，所以正常玩法产不出这枚卵，也就不会有受精卵'
    source: '据 Fishing.Fish.profiles.json:577-584; TackleShop/TerminalLayoutView.cs:429'
sources:
  - source: '成体产卵（该鱼种实际不可繁殖）'
    detail: '鱼卵由养殖设施里的成熟雌鱼隔夜产出，并记录母本等级与血统；但帝王赤甲蟹繁殖率与每夜产卵量都是 0，正常玩法没有可达的产卵途径，待补充（据 TackleShop/NativeFishFarmRuntime.cs:104-126; Fishing.Fish.profiles.json:577-584）'
related:
  - 'gf_emperor_red_crab'
  - 'gf_emperor_red_crab_fry'
  - 'gf_fishery_ecosystem'
notes: '价格 30，类型 FOOD，热量 60，非医疗鱼卵；数据里缺图标与占格记录（据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-24）'
---
