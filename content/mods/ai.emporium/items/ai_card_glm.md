---
item_id: 'ai_card_glm'
mod: 'ai.emporium'
usage:
  - type: 'use'
    text: '激活名片会弹出一张边角带试剂印的卡片，翻完点右上角关闭；名片登记成 DOCUMENT 并加 GUIDE_PAPER_TAG，是一份收得住的纸质文件。'
    source: '据 AiCardReading.cs:21-28;PaperBookRegistry.cs:697-712;AiEmporium.Books.card_glm.json'
  - type: 'order'
    text: '通讯录里叫「GLM（药品交易）」，号码 6200；她本人提醒别在上班时间打，但它只影响台词，预约本身按通话确认的日期生效。'
    source: '据 AiPhones.cs:15,322;AiCards.cs:227-296;AiLinesCard.cs:12'
  - type: 'sell'
    text: '她收食物、日用品和工具；自己带来的医药、麻醉品与化学物资共九种会按赃物摆上前台，买下的是带 50 点热度的赃物，不是干净货。'
    source: '据 AiRegistry.cs:87-93;AiClientFactory.cs:198-200'
  - type: 'story'
    text: '第一次和她完成汇报会插一段拦截对话，随后把名片夹与来客交易对照表一起送到店里；名片夹是 10×10 格的文档收纳，名片本身也能收进去。'
    source: '据 GlmFolio.cs:135-150,217-262;AiEmporium.Books.card_glm.json'
sources:
  - source: '首次见面交接'
    detail: '她到店交代完开场白才给名片，卡片先塞前台再塞库存，两处都没有空位就销毁并留话下次再给.(据 AiLinesCard.cs:12;AiArrivalHooks.cs:13-30;AiCards.cs:23-45)'
  - source: '到店排程'
    detail: '第 8 天起可以来店，保底首访从第 10 天起算；之后每次到访间隔 4 天，和别的常客共用每天两个名额.(据 AiRegistry.cs:85-86;AiScheduler.cs:83,110,141;AiSettings.cs:92)'
related:
  - 'ai_glm_card_folio'
  - 'ai_card_grok'
  - 'ai_trade_guide'
notes: '价格 0，占 2×1 格；DOCUMENT 加 IMPORTANT_TAG，AI 不会收购. 第 8 天预算约 438（350 加每天 11）；一次性包下她的带货可减 20%，让利幅度在十五位常客里仅次于 Llama 的 25%.(据 AiRegistry.cs:83-94;PaperBookRegistry.cs:697-704;AiBuyFilter.cs:35-50;AiSpec.cs:222-235)'
---
