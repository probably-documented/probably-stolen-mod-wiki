---
item_id: 'gf_great_white_shark'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'sell'
    text: '按重量计价：30 信用点/公斤；体重 50–100 公斤，单条约 1500–3000 信用点，品质等级再按 1/1.1/1.25/1.5/2.0 倍重估'
    source: '据 Fishing.Fish.fish.json:290-303; TackleShop/FishingQualityRuntime.cs:31; TackleShop.Mod.Items.Fish/FishPrices.cs:168-192'
  - type: 'process'
    text: '整鱼按 Boss 分切：鱼头 15%（1 件）、躯干肉 45%（4 件）、尾排 10%（2 件）、鱼杂 8%（1 件）、鱼翅 2%（1 件）；各件售价按重量与 2/4/5/2/50 的权重分配'
    source: '据 TackleShop/NativeBossFilletRuntime.cs:260-281,344-366'
  - type: 'process'
    text: '整鱼能进罐装，鱼种归辣味适性；也能投进鱼杂粉碎机（配电池），次日产出强化粉'
    source: '据 TackleShop/FishCanRecipeRules.cs:47-49; Fishing.Items.can-species.json:332; Fishing.Items.powder.json:45'
  - type: 'limit'
    text: '不吃鱼饵、不进普通鱼池：所有鱼点池都先剔除捕食者鱼种，所以只能等捕食者事件追上船只，再用鱼叉开战捕获'
    source: '据 TackleShop/TidalExpeditionRuntime.cs:12628-12633; TackleShop/PredatorNavigationController.cs:118-131'
sources:
  - source: '极光海域的捕食者事件'
    detail: '出海到极光后，航行满 4 小时起每 30 分钟按海上异动判定一次是否出现；异动 0–24/25–49/50–74/75–89/90–100 时概率分别为 10/20/35/50/70%，巨力引擎再 +20 个百分点。它追上船只时若有可用鱼叉就进入捕获战，否则直接撞船（据 TackleShop/PredatorNavigationController.cs:62-137; TackleShop.Logic.Expedition.Fishing/FightRules.cs:69-74; TackleShop/TidalExpeditionRuntime.cs:4365,4369）'
related:
  - 'gf_harpoon'
  - 'gf_shark_meat'
  - 'gf_shark_tail_steak'
  - 'gf_shark_fin'
  - 'gf_shark_head'
  - 'gf_powder_tide'
notes: '价格按重量 30/公斤，体重 50–100 公斤；鱼种定义占 6×2 格，数据里的占格取自鱼苗贴图 3×1；可入缸（TankAllowed），但不在养殖上限表里，吃料增重不计养殖加价（据 Fishing.Fish.fish.json:290-303; Fishing.Fish.sprites.json:1128-1132; TackleShop/NativeFishFarmCore.cs:13-35）'
---
