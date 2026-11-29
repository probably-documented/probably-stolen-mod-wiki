---
item_id: 'gf_strong_rat_dung_bait'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '出海用：双击把实物转进出航装备库，耐久 10；只在血色鱼影这个鱼点结算，成功率直接提高 50 个百分点，普通鱼点与巨型鱼影都拿不到这条加成；温泉排口每竿还会多扣 1 点耐久'
    source: '据 Fishing.Items.bait.json:133-156; TackleShop.Logic.Items/BaitRules.cs:22-51; TackleShop/FishingBaitRuntime.cs:54-66,103-128; TackleShop/TidalExpeditionRuntime.cs:4387'
  - type: 'use'
    text: '拾荒用：拖进随身鱼竿的鱼饵槽，把大黄鱼与鼠鱼在该钓点里的权重各加 48（基础 16 乘强效档 3），每轮消耗 1 点耐久，上鱼率固定 50%'
    source: '据 TackleShop/FishingBaitRuntime.cs:241-256,278-300; TackleShop/SimpleFishingRuntime.cs:384-392,465-470'
  - type: 'craft'
    text: '加工台合成：鼠屎球×1 加盐×3 换 1 个强效鼠屎球；要等威利的改良鱼饵委托做完（交齐四种基础鱼饵、隔一天拿到改良方法）这条配方才会列出来'
    source: '据 Fishing.Items.station.json:879-896; TackleShop/AdvancedBaitRecipeRuntime.cs:12,59-68; TackleShop/StoryRuntime.cs:1838-1872'
sources:
  - source: '加工台合成'
    detail: '鼠屎球加 3 份盐即时出 1 个强效鼠屎球；未解锁高级鱼饵时加工台会把这条配方藏起来，已经做出来的物品不受影响（据 Fishing.Items.station.json:879-896; Fishing.Gameplay.metadata.json:2527-2554; TackleShop/AdvancedBaitRecipeRuntime.cs:12,59-68）'
related:
  - 'gf_rat_dung_bait'
  - 'gf_durable_rat_dung_bait'
  - 'gf_ratfish'
  - 'gf_large_yellow_croaker'
  - 'gf_salt'
notes: '价格 33，占 1×1 格，类型 FOOD，带 FISHING_BAIT；耐久上限 10（基础鼠屎球 15、持久版 30），血色鱼影 +50 个百分点；拾荒把大黄鱼与鼠鱼权重各 +48（据 Fishing.Items.bait.json:133-156; TackleShop/FishingBaitRuntime.cs:241-256）'
---
