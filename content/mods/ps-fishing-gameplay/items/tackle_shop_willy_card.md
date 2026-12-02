---
item_id: 'tackle_shop_willy_card'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '当教程纸读：激活后打开名片页，标题是「威利的名片」，正文只有「渔具铺老板威利 / 电话：2424」，方便忘了号码时随时翻出来'
    source: '据 TackleShop/StoryRuntime.cs:101-103,440-445; Fishing.Items.documents.json:16-18'
  - type: 'story'
    text: '名片的真正作用是把威利拉进通讯录：初见剧情完成、拿到名片后，2424 才会登记成可拨打的电话，打过去能接旧渔网那条主线，也能打开威利的服务菜单（药剂设备、容器打印、料理经营等）'
    source: '据 TackleShop/StoryRuntime.cs:1202-1218,1382,1606-1620'
  - type: 'limit'
    text: '只在初见时发一次：发过之后写 PSTackleShop.IntroductionCardGranted，发放前还会先查背包里是否已有一张，重复触发不会给第二张；柜台放不下时名片留到下次剧情事件重试'
    source: '据 TackleShop/StoryRuntime.cs:448-500,1606-1620'
sources:
  - source: '威利初见剧情（见面礼）'
    detail: '第一次见威利、走完自我介绍对话后，名片与渔业终端一起当见面礼发放，名片直接生成在柜台上，价格 0 信用点；介绍对话里威利明说「这是我的电话」（据 TackleShop/StoryRuntime.cs:162-178,454-500,1606-1620; Localization/zh.csv:2697-2699）'
related:
  - 'gf_fishery_terminal'
  - 'tackle_shop_processing_manual'
  - 'tackle_shop_potion_manual'
notes: '价格 0，卖不出价钱，占 2×1 格，类型 DOCUMENT，标签 IMPORTANT_TAG 与 TUTORIAL_PAPER_TAG；正文标题和电话号码分别取自本地化 gameplay.2b8ae72efe3dae8e 与 gameplay.76f5a6df9fccb568（据 Fishing.Items.documents.json:3-25; TackleShop/StoryRuntime.cs:101-103）'
---
