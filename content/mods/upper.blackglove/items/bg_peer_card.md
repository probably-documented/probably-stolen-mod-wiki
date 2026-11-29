---
item_id: 'bg_peer_card'
mod: 'upper.blackglove'
usage:
  - type: 'use'
    text: '激活打开名片大图，背面手写号码 7777；名片本身不消耗.'
    source: '据 PeerCard.cs:44-72'
  - type: 'use'
    text: '电话拨 7777 选「预约」，同行第二天上门；两次预约之间隔 7 天。他每次带 3 个物资箱或 5-10 张钥匙卡，货上有 20% 加价.'
    source: '据 PeerCard.cs:221-300; FriendlyPeer.cs:19、52-79、137-158'
  - type: 'story'
    text: '同行第一次上门说完「这是我的名片」离开后，名片被摆到柜台，7777 同时进入电话簿.'
    source: '据 FriendlyPeer.cs:123-131、165-183; PeerCard.cs:319-391'
sources:
  - source: '同行的首次上门'
    detail: '同行在第 2、9、16…天自动上门；第一次离开后交名片，并注册 7777 电话.(据 FriendlyPeer.cs:23-50、137-183; PeerCard.cs:319-391)'
  - source: '电话预约'
    detail: '拨 7777 预约后次日上门，从预约当天起 7 天内不能再约.(据 PeerCard.cs:186-213、288-300)'
related:
  - 'bg_pasteur_card'
  - 'bg_assassin_card'
  - 'bg_blank_card'
notes: '价格 0、占 2×1 格；同行是供货商，不买店里的货；他带来的箱子与钥匙卡是本体物品，20% 加价在他离场时统一摘掉。'
---
