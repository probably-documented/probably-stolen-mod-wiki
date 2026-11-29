---
item_id: 'gf_muspels_son'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'sell'
    text: '按重量计价：108 信用点/公斤，体重 1200–2400 克，单条约 130–259 信用点，品级越高报价再上浮'
    source: '据 Fishing.Fish.fish.json:920-956; Fishing.Fish.profiles.json:1300-1340'
  - type: 'process'
    text: '切鱼时四种尺寸的原版鱼块（large/normal/small/tiny_fish_fillet）全部归并成同一件熔火鱼片；上风干架晒 1 天保留 80% 重量，成品按 90 信用点/公斤；封罐时该鱼种适合辣味'
    source: '据 TackleShop.Mod.Items.Fish/FishCuts.cs:39-71,96-146; TackleShop.assets.fish_processing.json:162-169,491; TackleShop/NativeFishDryingRuntime.cs:50; TackleShop/FishCanRecipeRules.cs:33-56'
  - type: 'use'
    text: '可入缸养殖并把鱼苗养大：繁殖率 20%，该鱼种养殖上限 16000 克；成年活鱼（成长阶段 ≥4）还能放进斗鱼赛报名板，天生技能为「余烬护势」（起手 4 点护势、回复 6 点护势）'
    source: '据 Fishing.Fish.profiles.json:1300-1340; TackleShop/NativeFishFarmCore.cs:35; TackleShop/FishDuelEntrants.cs:19-28; Fishing.Fish.Actions.Species.gf_muspels_son.json:1-30'
sources:
  - source: '林冠远征（异变鱼点）'
    detail: '林冠各区域在鱼点「林息」≥50 的异变状态才进池，按区域权重 10～40（区域 4 最高 40）；林息低于 50 的静林鱼点只有金鱼、星星豚、太空火箭鱼等，不出穆斯贝尔之子（据 TackleShop/TidalExpeditionRuntime.cs:4415,5917-5928,13083-13125,13205-13218）'
  - source: '简易拾荒（解锁林冠后）'
    detail: '简易钓鱼的额外鱼池里基础权重 10、稀有度倍率 2，只排单数日；四把渔具的鱼池都能抽到它，没有鱼王门槛（据 TackleShop/SimpleFishingRuntime.cs:26-27,449-470; Fishing.Gameplay.metadata.json:176-181,344-352,524-532,703-707）'
    probability: '与其他额外鱼种按权重竞争，源码没有给这单件的固定百分比'
  - source: '养殖繁殖'
    detail: '用受精卵孵出的鱼苗在循环水养殖设施里养大，成体再产卵；鱼卵与同缸成熟雄鱼受精后继续下一轮（据 TackleShop/NativeFishFarmRuntime.cs:104-165）'
related:
  - 'gf_muspels_son_fillet'
  - 'gf_muspels_son_roe'
  - 'gf_muspels_son_fry'
  - 'gf_fishery_ecosystem'
notes: '数据价格为空，按 108 信用点/公斤与 1200–2400 克体重折算；成体 4×3 格，图标与占格取自鱼苗贴图 2×2，随成长阶段变化；Mechanical=false、TankAllowed=true，原生模板 Tilapia；养殖上限 16000 克，成体 1800 克、老年 2400 克封顶；斗鱼优势属性为韧性（据 Fishing.Fish.fish.json:920-956; Fishing.Fish.profiles.json:1300-1340; TackleShop/NativeFishFarmCore.cs:35）'
---
