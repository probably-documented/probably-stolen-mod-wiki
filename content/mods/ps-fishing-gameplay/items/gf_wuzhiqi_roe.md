---
item_id: 'gf_wuzhiqi_roe'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '和同缸成熟雄鱼配对后会受精；受精卵放进养殖设施能孵出无支祁鱼苗，孵化时把亲本品级与血统记到鱼苗上'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; TackleShop/NativeFishFarmRuntime.cs:104-160'
  - type: 'eat'
    text: '未受精的无支祁鱼卵是食物，热量 60 千卡；该鱼种 roeIsMedical=false，没有治疗效果，也不能像医疗鱼卵那样稳定伤口'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:11-23'
sources:
  - source: '成体无支祁产卵'
    detail: '养殖设施里的成熟雌鱼会产卵，产卵时记录母本品级与血统；无支祁鱼卵按普通食用鱼卵处理，单价 30（据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; TackleShop/NativeFishFarmRuntime.cs:104-126）'
related:
  - 'gf_wuzhiqi'
  - 'gf_wuzhiqi_fry'
  - 'gf_wuzhiqi_fillet'
  - 'gf_fishery_ecosystem'
notes: '价格 30，占 1×1 格，类型 FOOD；热量 60；受精后带 FISH_FERTILIZED_TAG，可孵化成鱼苗；roeIsMedical=false（据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-23; Fishing.Fish.profiles.json:1053-1055）'
---
