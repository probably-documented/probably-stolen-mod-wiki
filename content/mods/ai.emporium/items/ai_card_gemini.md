---
item_id: 'ai_card_gemini'
mod: 'ai.emporium'
usage:
  - type: 'use'
    text: '翻开是一张烫金边卡片，卡片可拖动、右上角可关闭；名片里没有可交易内容，真正的用处是让她的号码进通讯录。'
    source: '据 AiCardReading.cs:21-28;PaperBookRegistry.cs:697-712;AiEmporium.Books.card_gemini.json'
  - type: 'order'
    text: '通讯录写作「Gemini（通行卡与补给箱）」，号码 1206；通话会给出预约答复，碰上商家休息日就改口说下次开门再来，通话后受全局电话冷却限制。'
    source: '据 AiPhones.cs:14,321;AiCards.cs:227-296;AiSettings.cs:84-90'
  - type: 'sell'
    text: '她收通行卡、补给箱和工具，拆封过的箱子不收；违禁品原则上拒收，但通行卡和补给箱属于例外，可以照常成交。'
    source: '据 AiRegistry.cs:61-66;GeminiContrabandPolicy.cs:15-33'
  - type: 'use'
    text: '她带来的货是奢侈品、零食和加工食品，固定六种备选，每次 2 到 3 件，一次性包下可减 15%。'
    source: '据 AiRegistry.cs:62-67;AiClientFactory.cs:198-200'
sources:
  - source: '首次见面交接'
    detail: '她到店谈完开场话把名片递出，名片优先放前台，其次库存，放不下就销毁并记下「下次见面再给」.(据 AiLinesCard.cs:11;AiArrivalHooks.cs:13-30;AiCards.cs:23-45)'
  - source: '到店排程'
    detail: '第 15 天进入随机来访池，保底首访从第 17 天起算；此后按 5 天到访冷却轮转，每天的名额还要和其他常客抢.(据 AiRegistry.cs:59-60;AiScheduler.cs:83,118-143;AiSettings.cs:92)'
related:
  - 'ai_card_gpt'
  - 'ai_card_kimi'
  - 'ai_trade_guide'
notes: '价格 0，占 2×1 格；DOCUMENT 加 IMPORTANT_TAG，AI 不收购. 采购预算第 15 天约 940（700 加每天 16，上限 3000）；只收 3 类货，拆封过的箱子会拒收.(据 AiRegistry.cs:57-66;PaperBookRegistry.cs:697-704;AiBuyFilter.cs:35-50;AiSpec.cs:222-235)'
---
