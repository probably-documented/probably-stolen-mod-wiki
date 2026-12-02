---
item_id: 'gf_rusty_slicing_knife'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '带 blade 装配件，按原版刀具方式处理鱼获：装配的是 HusbandryHelper.InitBladeItem，不挂 BUTCHER_TALLY_TAG；从小型沙丁鱼到赤尾鱼这类大鱼都能剖，剖出的鱼肉走本 mod 的 FishCuts 归并'
    source: '据 TackleShop.Mod.Items.Setup.Attachments/BladeAttachment.cs:9-15; TackleShop.Mod.Items.Fish/FishCuts.cs:39-70'
  - type: 'story'
    text: '钓鱼图鉴的「庖丁解鱼」徽记要求把全部非机械鱼各加工一次；判定只看图鉴里记下的加工记录，不看你用的是哪把刀'
    source: '据 TackleShop/FilletMasteryRuntime.cs:5-13; TackleShop/FishingProgressRuntime.cs:95-107,249-251'
  - type: 'sell'
    text: '渔具铺标价 20 信用点、每天进 1 把；威利终端把它放在渔具用品分类，按价值 20 结算，非消耗品每天限购 1 件'
    source: '据 TackleShop/Runtime.cs:44-53; TackleShop/TerminalProductCatalog.cs:55-60; TackleShop/TerminalPurchaseQuota.cs:31-41'
sources:
  - source: '威利渔具铺'
    detail: '渔具铺开张时货架上就摆 1 把生锈的片肉刀，和冰柜、养殖终端、鱼饵、盐一起作为基础货；库存按天重算，第二天回店会再补一把（据 TackleShop/Runtime.cs:44-53,240-270）'
    probability: '每天 1 把'
  - source: '威利终端（渔具用品）'
    detail: '出海用的渔业终端商店里，片肉刀归在渔具用品分类，价格取物品价值 20（据 TackleShop/TerminalProductCatalog.cs:20-60; TackleShop/TerminalPurchaseQuota.cs:35-41）'
related:
  - 'gf_sharp_slicing_knife'
  - 'gf_sardine_fillet'
  - 'gf_redtail_fish_fillet'
  - 'gf_fishery_ecosystem'
notes: '价格 20，占 4×2 格，类型 TOOL + WEAPON；带 blade 装配件，砍切音效 Tiny；简介写的是按原版方式处理鱼类取得鱼肉（据 Fishing.Items.food-weight-tools.json:1-20）'
---
