---
item_id: 'ai_card_mimo'
mod: 'ai.emporium'
usage:
  - type: 'use'
    text: '一张背面记满元件参数的方格纸名片，翻开就是一张可拖动的纸卡，右上角只有关闭按钮；名片注册时把可激活判断改成恒真，身体或精神再差也翻得开。'
    source: '据 AiCardReading.cs:21-27;PaperBookRegistry.cs:696-712;AiEmporium.Books.card_mimo.json (draggable, chrome)'
  - type: 'order'
    text: '拿到卡后通讯录出现「MiMo（电池与模块）」，默认号码 7000；拨号把 ai_mimo 排进次日客人队列，她第二天来店，电话冷却按全局设置的 3 天算，号码被占时这一位会顺延到下一个空号。'
    source: '据 AiPhones.cs:19,112-126,326;AiCards.cs:227-296;AiSettings.cs:84-94'
  - type: 'sell'
    text: '她只收工具和药品（TOOL、MEDICAL），工具还额外认电流转换器；锈蚀件带 CATEGORY_RUSTED 时会被逐件挑掉。'
    source: '据 AiRegistry.cs:187,192;AiClientFactory.cs:188-193;AiBuyFilter.cs:36-51,85-93'
  - type: 'use'
    text: '她带来的货是电池与模块：一次性电池 energy_credit_dis、六种解序器芯片 crypto_module_eng 到 crypto_module_sup、system_module_performance、wire、printer_plastic，每次 2 到 4 件，整包吃下按 12% 让利。'
    source: '据 AiRegistry.cs:188-194;AiClientFactory.cs:198-200'
sources:
  - source: '首次见面交接'
    detail: '她到店结巴地说完「这、这是我的名片」，把写着参数和号码的卡推给玩家；卡先前台、再进店内仓库，两处都没有空位就销毁并留话下次再给.(据 AiLinesCard.cs:16;AiArrivalHooks.cs:13-31;AiCards.cs:23-45)'
  - source: '到店排程'
    detail: '第 8 天起进入来访池，首访保底从第 10 天起算，之后每次间隔 4 天；Tier2 的基础判定是 20%，再叠加下层区声望，和别的常客共用每天两个名额.(据 AiRegistry.cs:180-186;AiScheduler.cs:63-88,104-115,166-181)'
related:
  - 'ai_card_minimax'
  - 'ai_card_qwen'
  - 'ai_trade_guide'
notes: '价格 0，占 2×1 格；DOCUMENT 加 IMPORTANT_TAG 与 GUIDE_PAPER_TAG，value 0，AI 收购时按 DOCUMENT 保护跳过. 第 8 天采购预算约 332（260 加每天 9，上限 3000、下限 50）；属下层区阵营，不收违禁品.(据 AiRegistry.cs:180-193;PaperBookRegistry.cs:696-712;AiBuyFilter.cs:36-51;AiSpec.cs:222-235)'
---
