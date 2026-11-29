---
item_id: 'ai_card_mistral'
mod: 'ai.emporium'
usage:
  - type: 'use'
    text: '压纹名片，纸面带着淡淡酒香，翻开只有关闭按钮；名片按纸质文件登记，读不读得懂都不影响翻开。'
    source: '据 AiCardReading.cs:21-27;PaperBookRegistry.cs:696-712;AiEmporium.Books.card_mistral.json'
  - type: 'order'
    text: '通讯录叫「Mistral（酒与食品）」，默认号码 807；拨号约她次日到店，电话冷却 3 天；她的带货台词会说车上的酒产地写得清楚。'
    source: '据 AiPhones.cs:25,112-126,333;AiCards.cs:227-296;AiSettings.cs:84-94'
  - type: 'sell'
    text: '她收零食、加工食品和奢侈品三类；过期件（CATEGORY_EXPIRED）会被挑掉，同一件货哪怕标签对也不收。'
    source: '据 AiRegistry.cs:336,341;AiClientFactory.cs:188-193;AiBuyFilter.cs:85-93'
  - type: 'use'
    text: '她每次带两到三瓶酒或吃食：wine_bottle、wine_berry、wine_yeast_red、processed_cheese、wine_book，五样都按酒水与加工食品摆，整包让 12%。她自己来买时更愿意为成桌的菜出价。'
    source: '据 AiRegistry.cs:337-342;AiClientFactory.cs:198-200'
sources:
  - source: '首次见面交接'
    detail: '她说完「懂行的人，我随时愿意再跑一趟」就递卡；卡先前台再进店内仓库，都放不下就销毁并留话下次再给.(据 AiLinesCard.cs:20;AiArrivalHooks.cs:13-31;AiCards.cs:23-45)'
  - source: '到店排程'
    detail: '第 15 天起才进来访池，保底首访从第 17 天起算，之后间隔 5 天；Tier3 的基础判定只有 15%，与 GPT、Claude 同档，每天仍只进两位常客.(据 AiRegistry.cs:326-335;AiScheduler.cs:63-88,104-115,166-181)'
related:
  - 'ai_card_qwen'
  - 'ai_card_kimi'
  - 'ai_trade_guide'
notes: '价格 0，占 2×1 格；DOCUMENT 加 IMPORTANT_TAG、GUIDE_PAPER_TAG，value 0，AI 不收购. 第 15 天预算约 810（600 加每天 14）；上层区阵营，不收违禁品；带货五样里酒占三样，剩下是奶酪和一本酒书.(据 AiRegistry.cs:327-347;PaperBookRegistry.cs:696-712;AiBuyFilter.cs:36-51;AiSpec.cs:222-235)'
---
