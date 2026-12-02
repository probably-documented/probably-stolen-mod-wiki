---
item_id: 'bg_pasteur_card'
mod: 'upper.blackglove'
usage:
  - type: 'use'
    text: '在物品栏激活会打开名片大图，正面只有号码 8887；只是展示，名片不会消耗.'
    source: '据 PasteurArc.cs:249-268'
  - type: 'use'
    text: '电话拨 8887：若店里正站着一位还没被举报的农夫顾客，选「举报」可拿 500 信用点并让警卫把他带走；门口没人或举报错人时，改为上层区声望 -10.'
    source: '据 PasteurArc.cs:762-805、850-886'
  - type: 'story'
    text: '帕斯泰尔助理首次上门（默认第 3 天）说完话离场后，把这张名片留在前柜台，同时 8887 热线开通.'
    source: '据 PasteurArc.cs:143-167、344-358'
sources:
  - source: '帕斯泰尔助理上门'
    detail: '助理默认在第 3 天插到队首上门，并把 8887 写进电话簿；对话结束离场后名片摆到前柜台.(据 PasteurArc.cs:151-167、344-358、728-760)'
  - source: '数据'
    detail: '价格 0、占 2×1 格、DOCUMENT 类，不能在战斗外使用.(据 PasteurArc.cs:249-264)'
related:
  - 'bg_peer_card'
  - 'bg_assassin_card'
  - 'bg_sudoku_note'
notes: '三张名片用途不同：刺客的名片用来雇杀手，同行的名片约同行商人，这一张是向帕斯泰尔举报农夫的热线；名片不消耗，同一名农夫只能被举报一次。'
---
