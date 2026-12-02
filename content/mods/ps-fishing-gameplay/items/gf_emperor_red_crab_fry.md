---
item_id: 'gf_emperor_red_crab_fry'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '放进循环水养殖设备后按六阶段成长：发育日 0/3/10/24/45/85 分别对应 1/60/1250/8000/37500/50000 克，吃料长出的新增体重才进加价账本'
    source: '据 Fishing.Fish.profiles.json:533-560; TackleShop/NativeFishFarmCore.cs:40-43'
  - type: 'limit'
    text: '价格 0，卖不出钱；带 FISH_FRY_TAG，罐装流程会直接拒绝鱼苗与鱼卵'
    source: '据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:18; TackleShop.Mod.Items.Canning/CanInputReader.cs:84-93'
  - type: 'limit'
    text: '帝王赤甲蟹 BreedChance=0、EggGramsPerNight=0，终端档案标「不可繁殖」，所以正常玩法拿不到受精卵，也就没有这条鱼苗'
    source: '据 Fishing.Fish.profiles.json:577-584; TackleShop/TerminalLayoutView.cs:429'
sources:
  - source: '孵化受精鱼卵（该鱼种实际不可繁殖）'
    detail: '鱼苗在流程上由同种受精卵孵化，孵化时会写入亲本等级与血统；但帝王赤甲蟹的繁殖率为 0，正常玩法取不到受精卵，这条鱼苗没有可达的常规来源，待补充（据 TackleShop/NativeFishFarmRuntime.cs:128-160; Fishing.Fish.profiles.json:577）'
related:
  - 'gf_emperor_red_crab'
  - 'gf_emperor_red_crab_roe'
  - 'gf_fishery_ecosystem'
  - 'gf_fish_training_tank'
notes: '价格 0，占 3×2 格；带 FISH_FRY_TAG；养殖满阶段 50000 克、老年 125 日（据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:6-33; Fishing.Fish.profiles.json:533-560）'
---
