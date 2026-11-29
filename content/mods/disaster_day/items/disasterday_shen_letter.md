---
item_id: 'disasterday_shen_letter'
mod: 'disaster_day'
usage:
  - type: 'story'
    text: '结局之后姜智安来送谢礼时，先把白蓝色箱子放到柜台上，第二段对话里再把沈主任托带的信递给你（ch5_thanks_jiang_letter）；信只给一次，ch5_letter_given 记过之后不再重复'
    source: '据 DisasterDayEvents.cs:3444-3472, :3501-3508, zh.csv:1327-1329'
  - type: 'story'
    text: '信里沈主任先谢你这次帮忙，说智安不出意外会带东西来、就当他一起送的；还点明箱里那块巧克力是智安自己做的，挺丑的，最后提了一句那孩子挺喜欢你'
    source: '据 zh.csv:1372, DisasterDayEvents.cs:3444-3462'
  - type: 'limit'
    text: '姜智安只出现在结局 1 到 5 的送别名单里；结局 6（革命军）与 7（两败俱伤）她不来，这封信也就没有来源'
    source: '据 DisasterDayEvents.cs:3323-3364, :3437'
sources:
  - source: '姜智安转交的沈主任来信'
    detail: '结局 1 到 5 的结局后谢礼来访，她在第二段对话里说「还有这个，是主任要我交给你的」，把信交到你手上；同一场里已经先给过一只装满吃的白蓝箱子（据 DisasterDayEvents.cs:3444-3472, :3501-3508, zh.csv:1327-1329）'
    probability: '结局 1 到 5 各一次'
related:
  - 'disasterday_jiang_gift'
  - 'disasterday_jiang_chocolate'
  - 'disasterday_youda_note'
  - 'disasterday_serpico_note'
notes: '价格 0，占 2×1 格，DOCUMENT、带重要物品标记与纸质音效；信只是文本，没有别的用途（据 DisasterDayItems.cs:150, :353-364）。'
---
