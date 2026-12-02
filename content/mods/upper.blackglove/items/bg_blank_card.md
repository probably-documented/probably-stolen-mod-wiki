---
item_id: 'bg_blank_card'
mod: 'upper.blackglove'
usage:
  - type: 'use'
    text: '双击打开卡片大图（blank_card.png），卡面只有一句「唯有能破解谜题者，才能来找寻我的踪迹」，点任意处关闭。'
    source: '据 SupplyMerchant.cs:1030-1047;Localization/zh.csv:1030'
  - type: 'story'
    text: '它和「朋友的考验」谜题纸条同一次送到柜台；谜底是四位数 0271，按顺序拨这个号就能约补给品商人第二天上门。'
    source: '据 SupplyMerchant.cs:420-433,487-516,632-636,800-807'
  - type: 'story'
    text: '这套谜题不是补给品商人给的，而是友善的同行第二次上门时留下的；同行每周二来一次，第一次只给一张 7777 的名片。'
    source: '据 FriendlyPeer.cs:29-56,132-142'
  - type: 'limit'
    text: '只送一次：SupplyPuzzle1 置 1 后同行不再提这套谜题，拨通一次后 271 也会从电话簿里删掉。'
    source: '据 SupplyMerchant.cs:611-636'
sources:
  - source: '同行第二次上门'
    detail: '同行第二次到店时说完「朋友的考验」就调用 GivePuzzleOne，1.6 秒后谜题纸条和空白名片一起摆到前柜台，柜台没位置就进背包.(据 FriendlyPeer.cs:132-142;SupplyMerchant.cs:465-527)'
    probability: '一次性'
related:
  - 'bg_sudoku_note'
  - 'bg_supply_box'
  - 'bg_peer_card'
  - 'bg_assassin_card'
notes: '价格 0，占 2×1 格；DOCUMENT，卖不出钱；真正的号码写在同批的谜题纸条上，名片只是个引子.(据 SupplyMerchant.cs:1032-1046)'
---
