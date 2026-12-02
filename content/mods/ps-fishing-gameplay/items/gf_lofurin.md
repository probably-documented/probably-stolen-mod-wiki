---
item_id: 'gf_lofurin'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'sell'
    text: '按重量计价：350 信用点/公斤；体重 800–1600 克，单条约 280–560 信用点，品质倍率 1.0–2.0 再乘一次'
    source: '据 Fishing.Fish.fish.json:883-918; TackleShop.Mod.Items.Fish/FishPrices.cs:83-109; TackleShop/FishingQualityRuntime.cs:31'
  - type: 'process'
    text: '整鱼可罐装，鱼种适性为盐渍；风干 4 天保留 50% 重量，干重按 480 信用点/公斤；鱼粉机会把它磨成修复粉（gf_powder_blossom）；片鱼时四个切块都归并成绯瓣鱼片'
    source: '据 TackleShop/FishCanRecipeRules.cs:37-44; TackleShop.assets.fish_processing.json:178-184; TackleShop/NativeFishDryingRuntime.cs:52; Fishing.Items.powder.json:21-47; TackleShop/FishPowderChemistryRuntime.cs:60; TackleShop.Mod.Items.Fish/FishCuts.cs:30-71'
  - type: 'story'
    text: '威利的「鱼王」电话委托会从黄金鱼、蓝晶鱼、落芙鳞、尼奥伦里点名一条上交，四条任选其一'
    source: '据 TackleShop/StoryRuntime.cs:49-51,1392-1400,1421-1425'
sources:
  - source: '林冠海域出海（落花鱼王点）'
    detail: '在威利处花 2000 信用点买下林冠定位情报后，从行星选择页前往林冠；落芙鳞只出现在落花鱼王点，压力低于 50 时该点配重为落芙鳞 40、太空火箭鱼 60，压力满 50 后退化成落花鱼群，它不再出现'
    probability: '鱼王点内 40/100；同点只有两种鱼（据 TackleShop/LinguanPlanetIntelRuntime.cs:12; TackleShop/TidalExpeditionRuntime.cs:13062-13090,13151-13157,13202-13216）'
  - source: '随身拾荒钓鱼（简易钓鱼特性）'
    detail: '解锁林冠情报后它才进随身池；标为鱼王，需要剧情第 4 阶段并解锁高级鱼饵、且当前拿的是碳纤维鱼竿或渔网才会放行；只在单日池出现，先按 50% 判定上鱼'
    probability: '基础权重 10、稀有度系数 1，是鱼王里最低的一档（尼奥伦同为 1）；每轮固定 50% 上鱼（据 TackleShop/SimpleFishingRuntime.cs:21-40,410-418,465-472; TackleShop/StoryRuntime.cs:115-139）'
  - source: '循环水养殖'
    detail: '成体入养殖设施后按 7、150、460、1200 克的阶段门槛成长，养殖体重上限 10000 克；BreedChance=10，鱼卵是医疗鱼卵（RoeIsMedical=true）（据 TackleShop/NativeFishFarmRuntime.cs:104-165; Fishing.Fish.profiles.json:1241-1299; TackleShop/NativeFishFarmCore.cs:34）'
related:
  - 'gf_lofurin_fillet'
  - 'gf_lofurin_roe'
  - 'gf_lofurin_fry'
  - 'gf_powder_blossom'
notes: '价格按重量 350/公斤，体重 800–1600 克；鱼种定义占 4×4 格，数据里的占格取自鱼苗贴图 2×2；可入缸、非机械鱼；养殖上限 10000 克；属稀有鱼集合（据 Fishing.Fish.fish.json:883-918; Fishing.Fish.sprites.json:357-358; TackleShop/TidalExpeditionRuntime.cs:4377-4380; TackleShop/NativeFishFarmCore.cs:34）'
---
