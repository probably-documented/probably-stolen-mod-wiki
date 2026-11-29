---
item_id: 'gf_lofurin_roe'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '医疗鱼卵：选中后对自己使用，只在鱼卵未受精、伤势尚未稳定时生效，稳定伤势并把伤势数值降低 3 点（图鉴写作「降低一级伤势」），用掉后鱼卵消失'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:23-35,38-45; TackleShop.localization.zh.json:1167'
  - type: 'eat'
    text: '鱼卵本身也是食物，热量 60 千卡；医疗鱼卵的单价因此按 60 信用点计，普通鱼卵只有 30'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:11-13'
  - type: 'process'
    text: '和同缸成熟雄鱼受精后带 FISH_FERTILIZED_TAG，放进养殖设施可孵出落芙鳞鱼苗，孵化时把母本品级按 25% 降 / 50% 平 / 25% 升传给鱼苗'
    source: '据 TackleShop/NativeFishFarmRuntime.cs:104-140; TackleShop/FishingQualityRuntime.cs:109-111'
  - type: 'limit'
    text: '受精后的鱼卵不能再当医疗品（CanUse 要求未受精）；落芙鳞图鉴把它标为「不自然繁殖」，正常玩法能否稳定产卵待补充'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:38-45; TackleShop.localization.zh.json:1166'
sources:
  - source: '成体落芙鳞与养殖设施'
    detail: '鱼卵对应落芙鳞的 roeIdentifier，产出时会记录母本等级与血统；落芙鳞繁殖率为 10%，但图鉴标「不自然繁殖」，资料只说明既有未受精鱼卵仍可用于治疗，具体产卵入口与孵化条件待补充（据 TackleShop/NativeFishFarmRuntime.cs:104-126; TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; Fishing.Fish.profiles.json:1241-1285; TackleShop.localization.zh.json:1166）'
related:
  - 'gf_lofurin'
  - 'gf_lofurin_fry'
  - 'gf_lofurin_fillet'
  - 'gf_fishery_ecosystem'
notes: '价格 60（医疗鱼卵），占 1×1 格，类型 MEDICAL + FOOD，带 ITEM_MEDICAL_TAG；热量 60；受精后带 FISH_FERTILIZED_TAG，可孵化成鱼苗（据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-24; Fishing.Fish.sprites.json:238-243）'
---
