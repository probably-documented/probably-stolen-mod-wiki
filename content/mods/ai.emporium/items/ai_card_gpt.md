---
item_id: 'ai_card_gpt'
mod: 'ai.emporium'
usage:
  - type: 'use'
    text: '名片翻开是一张标准商务卡，上面有电话号码、报价区间和上层区公司的签章；页面可拖动，关闭后回到物品栏。'
    source: '据 AiCardReading.cs:21-28;PaperBookRegistry.cs:697-712;AiEmporium.Books.card_gpt.json'
  - type: 'order'
    text: '通讯录显示「GPT（奢侈品与电子件）」，号码 1130；拨通只代表进入预约流程，通话回复的日期才是实际到店日，商家休息时会顺延到开门那天。'
    source: '据 AiPhones.cs:16,323;AiCards.cs:227-296;AiLinesCard.cs:13'
  - type: 'sell'
    text: '他收奢侈品、通行卡和零食，拒收二手货与有凹陷的货；想清一批高档品时他的预算最高，第 15 天约 1200。'
    source: '据 AiRegistry.cs:109-117;AiStockBalance.cs:152-173'
  - type: 'use'
    text: '店铺产业付清后，他的货单才解锁六件原版超科技（超级电子件、超级能量电池、超级涡轮增压器、超科技扩展舱、思维重编程器、无限神经核心），每张货单优先摆一件，占原本的带货名额。'
    source: '据 AiStockVariety.cs:9-18,109-120;AiStockIndex.cs:397,518-519;AiPhones.cs:507-513'
sources:
  - source: '首次见面交接'
    detail: '他谈完开场白把名片递来，先塞前台、塞不下进库存，都放不下就销毁并提醒下次见面再给.(据 AiLinesCard.cs:13;AiArrivalHooks.cs:13-30;AiCards.cs:23-45)'
  - source: '到店排程'
    detail: '第 15 天进入随机来访池，保底首访从第 17 天起算，之后每次间隔 6 天；每天只有两个常客名额，他不保证轮得到.(据 AiRegistry.cs:111-112;AiScheduler.cs:83,110;AiSettings.cs:92)'
related:
  - 'ai_card_gemini'
  - 'ai_card_grok'
  - 'ai_trade_guide'
notes: '价格 0，占 2×1 格；DOCUMENT 加 IMPORTANT_TAG，AI 不收购. 采购预算 900 加每天 20，第 15 天约 1200，上限 3000；他没有批发折扣，能量电池与扩容套件一律按常价结算.(据 AiRegistry.cs:109-117;PaperBookRegistry.cs:697-704;AiBuyFilter.cs:35-50;AiSpec.cs:222-235)'
---
