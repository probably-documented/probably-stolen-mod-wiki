---
item_id: 'gf_great_white_shark_roe'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'limit'
    text: '正常玩法得不到：大白鲨 BreedChance=0，终端档案标「不可繁殖」，产不出卵也就没有受精卵可孵化；养殖上限表里也没有它'
    source: '据 Fishing.Fish.profiles.json:518,523-524; TackleShop/TerminalLayoutView.cs:429; TackleShop/NativeFishFarmCore.cs:13-35'
  - type: 'eat'
    text: '若通过非正常途径取得，未受精的卵仍是食物，热量 60 千卡；大白鲨不是医疗鱼卵（roeIsMedical=false），没有治疗效果'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-23'
  - type: 'sell'
    text: '单枚基础价 30 信用点，与其它非医疗鱼卵同一档'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:11'
sources:
  - source: '仅数据定义（没有可达的获得途径）'
    detail: '鱼卵由养殖雌鱼产出；大白鲨繁殖率为 0，养殖上限表里也没有它，正常流程不会产卵或出现受精卵，待补充可达途径（据 Fishing.Fish.profiles.json:474-530; TackleShop/TerminalLayoutView.cs:429; TackleShop/NativeFishFarmCore.cs:13-35）'
related:
  - 'gf_great_white_shark'
  - 'gf_great_white_shark_fry'
  - 'gf_harpoon'
notes: '价格 30，类型 FOOD，热量 60，非医疗鱼卵；数据里缺图标与占格记录；罐装流程拒收鱼卵（据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; TackleShop.Mod.Items.Canning/CanInputReader.cs:84-86）'
---
