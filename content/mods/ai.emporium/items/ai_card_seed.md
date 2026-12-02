---
item_id: 'ai_card_seed'
mod: 'ai.emporium'
usage:
  - type: 'use'
    text: '纸面压着细碎叶脉的联络卡，翻开只有关闭按钮；它按纸质文件登记，能当文档收进名片夹，不会被当成种子处理。'
    source: '据 AiCardReading.cs:21-27;PaperBookRegistry.cs:696-712;AiEmporium.Books.card_seed.json'
  - type: 'order'
    text: '通讯录写「Seed（种子农资）」，默认号码 36000；拨号后她次日到店，电话冷却 3 天；她说要货就打电话，她按批次留。'
    source: '据 AiPhones.cs:23,112-126,332;AiCards.cs:227-296;AiSettings.cs:84-94;AiLinesCard.cs:21'
  - type: 'sell'
    text: '她收食物、日用品和药品；收购口径里没有水和种子，所以想拿种子换钱得先种出来。'
    source: '据 AiRegistry.cs:290;AiClientFactory.cs:188-193'
  - type: 'use'
    text: '她成批卖种子：nutrifruit_seed、kotton_seed、bloomberry_seed、fillerweed_seed、hydroreed_seed、dream_cap_seed，外加 coffee_bean；每次 8 到 12 件，整包让 12%，她说发芽率测过、单子就在手上。'
    source: '据 AiRegistry.cs:291-294;AiClientFactory.cs:198-200'
sources:
  - source: '首次见面交接'
    detail: '她说完「要货就打上面的电话」才把卡递过来；卡先前台、再进店内仓库，两处都没有空位就销毁并留话下次再给.(据 AiLinesCard.cs:21;AiArrivalHooks.cs:13-31;AiCards.cs:23-45)'
  - source: '到店排程'
    detail: '第 3 天起就可以来店，保底首访从第 5 天起算，之后每次间隔 3 天；Tier1 的基础判定 25%，是十五位常客里最高的一档.(据 AiRegistry.cs:281-289;AiScheduler.cs:63-88,104-115,166-181)'
related:
  - 'ai_card_doubao'
  - 'ai_card_llama'
  - 'ai_trade_guide'
notes: '价格 0，占 2×1 格；DOCUMENT 加 IMPORTANT_TAG、GUIDE_PAPER_TAG，value 0，AI 不收购. 第 3 天预算约 184（160 加每天 8）；下层区阵营，不收违禁品；带货 8 到 12 件是全常客里最宽的一批.(据 AiRegistry.cs:281-301;PaperBookRegistry.cs:696-712;AiBuyFilter.cs:36-51;AiSpec.cs:222-235)'
---
