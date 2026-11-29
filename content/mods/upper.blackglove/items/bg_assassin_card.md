---
item_id: 'bg_assassin_card'
mod: 'upper.blackglove'
usage:
  - type: 'use'
    text: '双击名片会打开卡片大图，显示名字和一行说明，点画面任意处关闭；名片不会因此消耗。'
    source: '据 AssassinBroker.cs:67-72;CardViewerRunner.cs:73;Localization/zh.csv:892'
  - type: 'story'
    text: '名片到手就等于认识刺客：4444 会写进原版电话簿，拨过去可付「店铺买价」请他做掉房东；房子已经是你的时不收费。'
    source: '据 AssassinBroker.cs:128-179,552-655'
  - type: 'story'
    text: '成交后房东死亡、房租 +300 的附加费撤销、房贷字段清零、房产直接归你，并排好次日的伪造房契；他还会在柜台留下香水 2 件和奢侈品 2 件当谢礼。'
    source: '据 AssassinBroker.cs:657-723,725-760,834-884'
  - type: 'limit'
    text: '只在销赃人剧本、第 22 天上门一次；已经成交或已经被标记不让他来，就不会再来，名片只是这条暗杀线的入口。'
    source: '据 AssassinBroker.cs:181-231'
sources:
  - source: '刺客上门留下'
    detail: '第 22 天刺客会插到客人队伍最前面，说完四句话就离场；1.2 秒后名片摆到前柜台，摆不下依次退到后柜台和背包，三处都放不下就挂起，次日开店补摆.(据 AssassinBroker.cs:181-231,255-301,452-550)'
    probability: '一次性'
  - source: '剧情位置'
    detail: '名片给出时 AssassinBrokerKnown 置 1，4444 才注册进电话簿；所以拿不到名片之前，电话簿里没有这个号码.(据 AssassinBroker.cs:128-179,532-533)'
related:
  - 'bg_forged_deed'
  - 'bg_peer_card'
  - 'bg_pasteur_card'
  - 'bg_forged_keycard'
notes: '价格 0，占 2×1 格；DOCUMENT，卖不出钱；名片本身不消耗，4444 会一直留在电话簿里.(据 AssassinBroker.cs:58-88)'
---
