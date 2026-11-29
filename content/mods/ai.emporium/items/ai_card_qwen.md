---
item_id: 'ai_card_qwen'
mod: 'ai.emporium'
usage:
  - type: 'use'
    text: '印制考究的私人采购名片，翻开只有关闭按钮；卡片登记成 DOCUMENT 加 GUIDE_PAPER_TAG，能夹进名片夹一类的文档容器。'
    source: '据 AiCardReading.cs:21-27;PaperBookRegistry.cs:696-712;AiEmporium.Books.card_qwen.json'
  - type: 'order'
    text: '通讯录显示「千问（酒与收藏品）」，默认号码 2572；拨号后次日到店，电话冷却 3 天；她给卡时特意说这张很难得，弄丢了自己想办法。'
    source: '据 AiPhones.cs:18,112-126,331;AiCards.cs:227-296;AiSettings.cs:84-94;AiLinesCard.cs:15'
  - type: 'sell'
    text: '她收奢侈品、书籍和酒水；寒酸件带 CATEGORY_SHABBY 时不收。客人被设成 Variety 口径，同一款物品她只收一件，重复的那件在判定里直接算不买。'
    source: '据 AiRegistry.cs:159,168;AiClientFactory.cs:194-196;AiBuyFilter.cs:85-93'
  - type: 'use'
    text: '她自己带 14 种日用与净水用品，从 skincare_cream、neuroactive_perfume、aquascan、water_filter_adv 一直到 water_filter，每次 2 到 3 件，整包让 15%；同款只收一次只约束她的收购，不影响她卖货。'
    source: '据 AiRegistry.cs:160-169;AiClientFactory.cs:194-200'
sources:
  - source: '首次见面交接'
    detail: '她说完「本小姐难得给出去一张」才把卡递过来；卡先前台、再进店内仓库，两处都满就销毁并留话下次再给.(据 AiLinesCard.cs:15;AiArrivalHooks.cs:13-31;AiCards.cs:23-45)'
  - source: '到店排程'
    detail: '第 8 天起进入来访池，保底首访从第 10 天起算，之后间隔 4 天；Tier2 基础判定 20%，叠加上层区声望，和别的常客共用每天两个名额.(据 AiRegistry.cs:150-158;AiScheduler.cs:63-88,104-115,166-181)'
related:
  - 'ai_card_mistral'
  - 'ai_card_glm'
  - 'ai_trade_guide'
notes: '价格 0，占 2×1 格；DOCUMENT 加 IMPORTANT_TAG、GUIDE_PAPER_TAG，value 0，AI 不收购. 第 8 天预算约 380（300 加每天 10）；上层区阵营，不收违禁品；让利 15% 在十五位常客里属中上，仅次于 GLM 的 20% 与 Llama 的 25%.(据 AiRegistry.cs:150-174;PaperBookRegistry.cs:696-712;AiBuyFilter.cs:36-51;AiSpec.cs:222-235)'
---
