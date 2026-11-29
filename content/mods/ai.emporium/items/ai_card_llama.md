---
item_id: 'ai_card_llama'
mod: 'ai.emporium'
usage:
  - type: 'use'
    text: '用旧包装纸裁成的联络卡，翻开后只有号码和几行潦草的字，页面能拖动；她叮嘱有用就留着、没用就扔，别让穿制服的看见。'
    source: '据 AiCardReading.cs:21-28;PaperBookRegistry.cs:697-712;AiEmporium.Books.card_llama.json;AiLinesCard.cs:21'
  - type: 'order'
    text: '通讯录叫「Llama（废料换粮）」，号码 31405；拨号可以请她按约定日期来店，她带来的都是从废料堆里翻出的旧金属与零件，不是官方补给。'
    source: '据 AiPhones.cs:24,326;AiCards.cs:227-296;AiRegistry.cs:305-306'
  - type: 'sell'
    text: '她只收食物、饮水和饮料；水类必须是装着水、纯度 9800 到 10000 的液体容器，空瓶与低纯度水不收，这道水质门槛对所有 AI 买家都生效。'
    source: '据 AiRegistry.cs:307-309;AiBuyFilter.cs:14-34'
  - type: 'use'
    text: '她带来的货是废品、废金属、金属锭、枪件和普通矿石，每次 2 到 3 件，一次性包下可减 25%，是十五位常客里让利最狠的一个。'
    source: '据 AiRegistry.cs:307-318;AiClientFactory.cs:198-200'
sources:
  - source: '首次见面交接'
    detail: '她到店说完开场白把卡塞过来，先放前台、放不下进库存，两处都满就销毁并提示下次见面再给.(据 AiLinesCard.cs:21;AiArrivalHooks.cs:13-30;AiCards.cs:23-45)'
  - source: '到店排程'
    detail: '第 3 天就能来店，保底首访从第 5 天起算，之后每次间隔 3 天；她的预算最低，来得勤但买得少.(据 AiRegistry.cs:309-312;AiScheduler.cs:83,141;AiSettings.cs:92)'
related:
  - 'ai_card_deepseek'
  - 'ai_card_doubao'
  - 'ai_trade_guide'
notes: '价格 0，占 2×1 格；DOCUMENT 加 IMPORTANT_TAG，AI 不收购. 第 3 天预算约 115（100 加每天 5，预算保底 50）；废品换粮的差价来自一次性包货时 25% 的折扣，她本人不收违禁品.(据 AiRegistry.cs:309-318;PaperBookRegistry.cs:697-704;AiBuyFilter.cs:35-50;AiSpec.cs:222-235)'
---
