---
item_id: 'ai_card_kimi'
mod: 'ai.emporium'
usage:
  - type: 'use'
    text: '素白名片翻开后可以拖动，也可以直接夹进书里当书签；卡片来自上层区图书馆，翻页时不带任何额外按钮，只有关闭。'
    source: '据 AiCardReading.cs:21-28;PaperBookRegistry.cs:697-712;AiEmporium.Books.card_kimi.json;AiLinesCard.cs:18'
  - type: 'order'
    text: '通讯录名字是「Kimi（酒与磁带）」，号码 10000；她的话很少，电话里也只有请她来和问货两种答复，约完需要等全局冷却。'
    source: '据 AiPhones.cs:21,325;AiCards.cs:227-296;AiSettings.cs:84-90'
  - type: 'sell'
    text: '她收奢侈品、通行卡和材料，拆封过的箱子不收；磁带虽然在她带货清单里，卖回给她时会被直接判定拒收。'
    source: '据 AiRegistry.cs:242-246,249;KimiTapeRefusal.cs:12-22'
  - type: 'use'
    text: '她每次带 2 到 4 件货，固定是酒、营养果和磁带（货单写着 cassette1 到 cassette3，实际会换成模组自带的五首曲目磁带），一次性包下可减 10%；磁带按 50% 损坏版、35% 受损版、15% 完好版抽取。'
    source: '据 AiRegistry.cs:242-247;AiClientFactory.cs:198-200;AiStockIndex.cs:269-272;KimiTapes.cs:113-123,151-164'
sources:
  - source: '首次见面交接'
    detail: '她到店说完那句很短的开场白后递卡，卡先放前台、再进库存，两处都满就销毁并留话下次再给.(据 AiLinesCard.cs:18;AiArrivalHooks.cs:13-30;AiCards.cs:23-45)'
  - source: '到店排程'
    detail: '第 8 天起进入来访池，保底首访从第 10 天起算，之后每次间隔 4 天；图书馆来的她和上层区常客共用每天两个名额.(据 AiRegistry.cs:239-240;AiScheduler.cs:83,110;AiSettings.cs:92)'
related:
  - 'ai_kimi_tape_bleeding'
  - 'ai_card_mistral'
  - 'ai_trade_guide'
notes: '价格 0，占 2×1 格；DOCUMENT 加 IMPORTANT_TAG，AI 不收购. 第 8 天预算约 400（320 加每天 10）；她只收奢侈品、通行卡和材料，拆封箱会挑掉，磁带即使在她自己的带货清单里也不回收.(据 AiRegistry.cs:237-247;PaperBookRegistry.cs:697-704;AiBuyFilter.cs:35-50;AiSpec.cs:222-235;KimiTapeRefusal.cs:12-22)'
---
