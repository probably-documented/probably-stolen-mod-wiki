---
item_id: 'gf_wuzhiqi_fry'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '放进循环水养殖设施后按成长节点长大：14、400、1100、2500 克依次升阶，2500 克起算成体、3200 克转老年；该鱼种养殖上限 30000 克'
    source: '据 TackleShop/NativeFishFarmRuntime.cs:141-165; Fishing.Fish.profiles.json:1005-1060; TackleShop/NativeFishFarmCore.cs:30'
  - type: 'limit'
    text: '价格 0，卖不出钱；也不能直接罐装或腌制，罐装流程会拒绝带 FISH_FRY_TAG 的鱼苗与鱼卵'
    source: '据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:18; TackleShop.Mod.Items.Canning/CanInputReader.cs:84-89'
sources:
  - source: '孵化受精卵'
    detail: '把无支祁受精卵放进养殖设施孵化得到鱼苗；孵化时会把亲本的品级与血统记到鱼苗上（据 TackleShop/NativeFishFarmRuntime.cs:128-160）'
related:
  - 'gf_wuzhiqi'
  - 'gf_wuzhiqi_roe'
  - 'gf_wuzhiqi_fillet'
  - 'gf_fishery_ecosystem'
notes: '价格 0，占 1×1 格；带 FISH_FRY_TAG；养殖上限 30000 克，成体门槛 2500 克、老年 3200 克（据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:8-33; Fishing.Fish.profiles.json:1005-1060; TackleShop/NativeFishFarmCore.cs:30）'
---
