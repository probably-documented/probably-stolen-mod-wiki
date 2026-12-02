---
item_id: 'eleanor_note'
mod: probably_eleanor_followup
title: ''
usage:
  - type: 'activate'
    text: '双击或在物品栏里激活，打开纸条读内容；每一张对应一套标题、正文和落款'
    source: '据 ItemRegistry.cs:166-171、EleanorNote.cs:29-35'
  - type: 'story'
    text: '纯洁线的保释探视里，王尔德按你已付的保释比例给纸条：达到 75%、50%、25%、10% 时各给一篇固定的，四篇都给过之后从 8 篇随机稿里抽还没抽过的那篇'
    source: '据 PurityClients.cs:143-150、PurityNotes.cs:13-26、:63-103'
  - type: 'collect'
    text: '文档类、带重要标记，标价 0，没有别的用途；每次探视最多带一张，想收齐要多跑几趟'
    source: '据 ItemRegistry.cs:155-165、PurityClients.cs:143-150'
sources:
  - source: '保释探视'
    detail: 'CreateBailVisit 在第二句进度对白开始时调用 PurityNotes.PickForBail 并生成纸条，走 EleanorNote.Spawn 放到柜台中间'
    probability: '按累计保释进度解锁 75/50/25/10% 四档各一次，之后从 8 篇随机池抽取（据 PurityNotes.cs:11-26）'
  - source: '数据'
    detail: '价格 0、占 2×2；类型 DOCUMENT；带 IMPORTANT_TAG；物品 id 固定，纸条内容由生成时传入的 noteId 决定'
    probability: '据 data/mods/probably_eleanor_followup.json 与 ItemRegistry.cs:155-173'
related:
  - 'eleanor_sex_diary'
  - 'eleanor_little_toy'
  - 'eleanor_perfume'
notes: '随机池共 8 篇，抽过的不再重复，抽完一轮会重新开始计数（据 PurityNotes.cs:63-103）。这版里 PickForRetry 的两篇（down_payment_A/B）没有调用点，实际见不到。'
---
