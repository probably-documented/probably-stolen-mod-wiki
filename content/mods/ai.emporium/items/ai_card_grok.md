---
item_id: 'ai_card_grok'
mod: 'ai.emporium'
usage:
  - type: 'use'
    text: '激活后翻出一张黑色联络卡，卡片带关闭按钮；她给卡时特意交代治安部问起就说没见过她，这张卡本身也不带任何官方签章。'
    source: '据 AiCardReading.cs:21-28;PaperBookRegistry.cs:697-712;AiEmporium.Books.card_grok.json;AiLinesCard.cs:14'
  - type: 'order'
    text: '通讯录叫「Grok（交易／改枪）」，号码 3140；拨号问她来收货是默认选项，符合条件后还会多出一项「带改枪订单来店里」。'
    source: '据 AiPhones.cs:17,324,377-383;AiCards.cs:227-296'
  - type: 'sell'
    text: '她收奢侈品、零食、加工食品、枪械、弹药和违禁品，七类通吃；没有批发折扣，卖她等于按件清库存。'
    source: '据 AiRegistry.cs:133-140;AiClientFactory.cs:198-200'
  - type: 'use'
    text: '改枪单要同时满足两件事：店主是枪匠开局或已取得 I 级武器许可，且此前至少和她面交过一次货；任一条件不满足时，电话里只给「先取得 I 级武器许可」或「先约老娘来收趟货」的拒绝台词。'
    source: '据 AiClientFactory.cs:19-29,104-122;AiPhones.cs:306-313,379-382'
sources:
  - source: '首次见面交接'
    detail: '她到店说完开场白后把黑卡拍给玩家，卡片先放前台再进库存，两处都满就销毁并留话下次再给.(据 AiLinesCard.cs:14;AiArrivalHooks.cs:13-30;AiCards.cs:23-45)'
  - source: '到店排程'
    detail: '第 10 天起可以来店，保底首访从第 12 天起算，之后每次间隔 5 天；她的到访不带枪匠判定，改枪是另一条电话入口.(据 AiRegistry.cs:135-138;AiScheduler.cs:83,110;AiClientFactory.cs:10)'
related:
  - 'ai_card_glm'
  - 'ai_card_hunyuan'
  - 'ai_card_gpt'
notes: '价格 0，占 2×1 格；DOCUMENT 加 IMPORTANT_TAG，AI 不收购. 第 10 天预算约 520（400 加每天 12）；她属于黑市阵营、收违禁品，改枪单是独立客户端 ai_grok_order，来访时按订单目的切换开场.(据 AiRegistry.cs:130-140;PaperBookRegistry.cs:697-704;AiBuyFilter.cs:35-50;AiSpec.cs:222-235;AiClientFactory.cs:16-27)'
---
