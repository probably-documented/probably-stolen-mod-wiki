---
item_id: 'bg_forged_deed'
mod: 'upper.blackglove'
usage:
  - type: 'story'
    text: '房东被刺客做掉后的第二天，杀手把房契送到柜台（摆不下就放进背包）；剧情上它就是「这家店归你」的凭据。'
    source: '据 DeedHandover.cs:74-96,240-263'
  - type: 'story'
    text: '收到房契后的对话里选「继续经营」：店铺正式归你，并把乔·王尔德介绍超科技网络的剧情排进日程；选「结束营业」直接走原版 buyout 结局。'
    source: '据 DeedHandover.cs:163-236'
  - type: 'limit'
    text: '只发一次，发出后 DeedGiven 置 1；手里已经没有房契的旧存档会让杀手补送一张。'
    source: '据 DeedHandover.cs:278-322'
sources:
  - source: '杀手次日送契'
    detail: '刺客在第 N 天办掉房东后 QueueVisit 记下日期；第 N+1 天开店生成客人时把杀手排到队首，到店即发伪造房契.(据 DeedHandover.cs:74-96,135-238)'
    probability: '一次性'
related:
  - 'bg_assassin_card'
  - 'bg_forged_keycard'
  - 'bg_peer_card'
notes: '价格 0；数据里没有尺寸，沿用原版 deed 立绘；DOCUMENT + IMPORTANT_TAG + IS_OWNED_TAG，不是普通商品，卖不掉；真房契随房东一起埋了，这张是假的，但足够让所有人相信店是你的.(据 DeedHandover.cs:34-72;Localization/zh.csv:1233)'
---
