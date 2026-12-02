---
item_id: 'ai_card_hunyuan'
mod: 'ai.emporium'
usage:
  - type: 'use'
    text: '翻开是一张折角的茶楼纹样名片，卡面可拖动，右上角关闭；号码和账目都写在上面，和别家的名片一样不会在读完后消失。'
    source: '据 AiCardReading.cs:21-28;PaperBookRegistry.cs:697-712;AiEmporium.Books.card_hunyuan.json;AiLinesCard.cs:23'
  - type: 'order'
    text: '通讯录写作「混元（彩票与刮刮卡）」，号码 13000；电话里同样有「请你来一趟店里」与问货两项，问货最多列 4 件，而且赌徒币卖过之后就从货单里消失。'
    source: '据 AiPhones.cs:26,333,516-522;AiCards.cs:227-296'
  - type: 'sell'
    text: '他收奢侈品、药物和武器，谈判时按品类、单价、抹零的顺序报账；「抹零可以，白送不行」是他的原话，零头只是他嘴上让的价。'
    source: '据 AiRegistry.cs:361-364;AiJudgeLines.cs (hunyuan)'
  - type: 'use'
    text: '他带来的货是彩票、刮刮卡、整叠刮刮卡和赌徒币，赌徒币只在没买过时出现一次；一次带两件以上时还有 30% 概率额外塞一副上锁补给箱与配套钥匙卡。'
    source: '据 AiRegistry.cs:360-364;AiStockIndex.cs:401-407;AiStockVariety.cs:94-101,218-252;AiStockIndex.cs:595-607'
sources:
  - source: '首次见面交接'
    detail: '他谈完开场白把名片递出，卡片优先放前台、其次库存，两处都满就销毁并留话下次再给.(据 AiLinesCard.cs:23;AiArrivalHooks.cs:13-30;AiCards.cs:23-45)'
  - source: '到店排程'
    detail: '第 8 天可以来店，保底首访从第 10 天起算，之后每次间隔 4 天；他和其他常客一起分每天两个名额，黑市出身的他并不比上层区常客优先.(据 AiRegistry.cs:352-359;AiScheduler.cs:83,110;AiSettings.cs:92)'
related:
  - 'ai_card_grok'
  - 'ai_card_glm'
  - 'ai_trade_guide'
notes: '价格 0，占 2×1 格；DOCUMENT 加 IMPORTANT_TAG，AI 不收购. 第 8 天预算约 420（340 加每天 10）；一次性包下他的彩票类可减 15%，赌徒币例外，只卖一次且不重复补货.(据 AiRegistry.cs:356-364;PaperBookRegistry.cs:697-704;AiBuyFilter.cs:35-50;AiSpec.cs:222-235;AiStockIndex.cs:595-607)'
---
