---
item_id: 'gf_large_yellow_croaker'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'sell'
    text: '按重量计价：45 信用点/公斤；体重 300–2000 克，单条约 14–90 信用点，品质倍率还会按 1.0/1.1/1.25/1.5/2.0 再乘一次'
    source: '据 Fishing.Fish.fish.json:44-83; TackleShop.Mod.Items.Fish/FishPrices.cs:83-109; TackleShop/FishingQualityRuntime.cs:31'
  - type: 'process'
    text: '整鱼可罐装：鱼种不在盐渍/辣味名单里，按默认油浸适性计分；风干 2 天保留 80% 重量，干重按 60 信用点/公斤；也能整条进鱼粉机磨成修复粉；片鱼时四个尺寸的切块都归并成黄鱼片（gf_yellow_croaker_fillet）'
    source: '据 TackleShop/FishCanRecipeRules.cs:22-58; TackleShop.assets.fish_processing.json:82-88; TackleShop/NativeFishDryingRuntime.cs:40; Fishing.Items.powder.json:10-47; Fishing.Fish.products.json:4; TackleShop.Mod.Items.Fish/FishCuts.cs:30-71'
  - type: 'story'
    text: '出海地图生成鱼点时，离港口 5 格内的普通鱼点会额外塞一条大黄鱼或鼠鱼当新手保底；单日鱼群新闻抽中它时，当日鱼池里它的权重 ×3，反向新闻则 ÷3'
    source: '据 TackleShop/TidalExpeditionRuntime.cs:9081-9085,9611-9621,9652-9661; TackleShop/FishSchoolNewsRuntime.cs:20-28,82-93'
sources:
  - source: '远洋出海（普通鱼池）'
    detail: '四种渔具的鱼池都有它，基础权重 25（简易鱼竿）、24（双钩）、30（碳纤维鱼竿与渔网）；出生点附近还会被当成保底鱼额外补进池子'
    probability: '同池权重合计 320–348，鱼群新闻会把当日鱼种权重 ×3 或 ÷3（据 Fishing.Gameplay.metadata.json:116,260,432,607; TackleShop/SimpleFishingRuntime.cs:17; TackleShop/FishSchoolNewsRuntime.cs:82-93）'
  - source: '随身拾荒钓鱼（简易钓鱼特性）'
    detail: '开了简易钓鱼后每轮固定 50% 上鱼；大黄鱼只在单日池（OddFish），失败则执行原版拾荒；鼠屎球鱼饵把它与鼠鱼列为吸引目标，对应权重 +16，强效鱼饵 ×3'
    probability: '上鱼判定 50%，再按池内权重抽鱼种（据 TackleShop/SimpleFishingRuntime.cs:17,385-392,465-470; TackleShop/FishingBaitRuntime.cs:247）'
  - source: '循环水养殖'
    detail: '成体放进去后按 6、65、180、1150 克的阶段门槛成长，养殖体重上限 35000 克；成熟雌鱼会产卵，与成熟雄鱼同缸受精后孵成鱼苗（据 TackleShop/NativeFishFarmRuntime.cs:104-165; Fishing.Fish.profiles.json:120-178; TackleShop/NativeFishFarmCore.cs:17）'
related:
  - 'gf_large_yellow_croaker_fry'
  - 'gf_large_yellow_croaker_roe'
  - 'gf_yellow_croaker_fillet'
  - 'gf_small_yellow_croaker'
notes: '价格按重量 45/公斤，体重 300–2000 克；鱼种定义占 3×2 格，数据里的占格取自鱼苗贴图 2×1；可入缸、非机械鱼；养殖上限 35000 克，BreedChance=32（据 Fishing.Fish.fish.json:44-83; Fishing.Fish.sprites.json:350-351; TackleShop/NativeFishFarmCore.cs:17）'
---
