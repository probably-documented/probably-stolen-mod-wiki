---
item_id: 'ai_card_doubao'
mod: 'ai.emporium'
usage:
  - type: 'use'
    text: '激活后翻出一张硬卡片，正面是补给站的联络方式；它和普通文件一样可以在任何时候翻开，因为是名片类物品，阅读能力不够也不影响激活。'
    source: '据 AiCardReading.cs:21-28;PaperBookRegistry.cs:697-712;AiEmporium.Books.card_doubao.json'
  - type: 'order'
    text: '通讯录条目写作「豆包（日用补给）」，号码 115；拨通后她会报一个到店日期，不想等随机来访时这是唯一能指定日期的方式，打完电话要等全局冷却结束才能再约。'
    source: '据 AiPhones.cs:20,157-181,322;AiCards.cs:227-296;AiSettings.cs:84-90'
  - type: 'sell'
    text: '她到店只收药品和工具，按实报价格结算，不收奢侈品与零食；日用品是她自己卖的，别指望把日用品倒卖给她。'
    source: '据 AiRegistry.cs:211,215'
  - type: 'use'
    text: '她每次带 2 到 3 件日用品或食品，备选共 22 种，从厕纸、纸巾、洗发水、牙膏到加工食品、饮料、瓶装水与配给水都有；一次性包下她的带货可减 12%。'
    source: '据 AiRegistry.cs:211-221;AiClientFactory.cs:198-200'
sources:
  - source: '首次见面交接'
    detail: '她到店打完招呼后递卡，卡先放前台、放不下再进库存，都放不下就销毁并提示下次再给.(据 AiLinesCard.cs:17;AiArrivalHooks.cs:13-30;AiCards.cs:23-45)'
  - source: '到店排程'
    detail: '第 3 天起可来，保底首访从第 5 天起算；默认每天最多两位常客到店，她和其他常客一起竞争当天的名额.(据 AiRegistry.cs:209;AiScheduler.cs:83,110;AiSettings.cs:92)'
related:
  - 'ai_card_deepseek'
  - 'ai_card_llama'
  - 'ai_trade_guide'
notes: '价格 0，占 2×1 格；DOCUMENT 品类并带 IMPORTANT_TAG，不能被 AI 收购. 采购预算从 140 起每天加 7，第 3 天约 161；一次性包下她的带货可减 12%.(据 AiRegistry.cs:207-221;PaperBookRegistry.cs:697-704;AiBuyFilter.cs:35-50;AiSpec.cs:222-235)'
---
