---
item_id: 'ai_card_claude'
mod: 'ai.emporium'
usage:
  - type: 'use'
    text: '在物品栏激活名片就翻开一张可拖动的纸质卡片，右上角带关闭按钮，背面写着信托所的委托流程；名片注册时把可激活判断改成恒真，所以读不读得懂文件都能打开。'
    source: '据 AiCardReading.cs:21-28;PaperBookRegistry.cs:697-712;AiEmporium.Books.card_claude.json (draggable, chrome)'
  - type: 'order'
    text: '领到名片后通讯录里出现「Claude（鉴定委托）」，默认号码 314；拨号可把 Claude 约到店里，通话会说明是今天来还是次日来，同一位同时只能挂一个预约。'
    source: '据 AiPhones.cs:12,157-181,319;AiCards.cs:227-296'
  - type: 'use'
    text: '她到店后会在前台摆出待鉴定的货，数量取设置里的 Quantity，未设置时 2 到 4 件；鉴定品按货品自身估值挂上默认价与客方价，成交与否看玩家报价。'
    source: '据 ClaudeAppraisalOffer.cs:140-160,196-204;AiClientFactory.cs:351-355'
sources:
  - source: '首次见面交接'
    detail: 'Claude 到店谈完开场话后递出名片，名片先塞前台、塞不下再放库存，两处都放不下就销毁并提示下次见面再给.(据 AiLinesCard.cs:9;AiArrivalHooks.cs:13-30;AiCards.cs:23-45)'
  - source: '到店排程'
    detail: '她是随机来访的常客，默认概率 -1 表示首次见面保底，第 15 天可来、首访保底从第 17 天起算；此外店里必须先有鉴定证书，没有证书时排程会跳过她.(据 AiRegistry.cs:16;AiScheduler.cs:83,128-135;AiSettings.cs:84-90)'
related:
  - 'ai_card_gpt'
  - 'ai_card_gemini'
  - 'ai_trade_guide'
notes: '价格 0，占 2×1 格；DOCUMENT 品类，带 IMPORTANT_TAG 与 GUIDE_PAPER_TAG，AI 收购时会把它当保护物品跳过. 她自己只收工具和通行卡、不收过期品，第 15 天时采购预算约 825（600 加每天 15，上限 3000）；电话冷却走全局设置，默认 3 天.(据 AiRegistry.cs:14-19;PaperBookRegistry.cs:697-704;AiBuyFilter.cs:35-50;AiSpec.cs:222-235;AiSettings.cs:84-90)'
---
