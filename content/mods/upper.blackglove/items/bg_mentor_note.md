---
item_id: 'bg_mentor_note'
mod: 'upper.blackglove'
usage:
  - type: 'use'
    text: '双击打开阅读界面：优先使用原版书页 mentor_note_book；找不到时改用自绘两页面板，可用“下一页/上一页/关闭”切换或关闭，自绘面板按 ESC 也能关，笔记本身不消耗。'
    source: '据 MentorNote.cs:75-98,176-207;MentorNoteRunner.cs:42-100'
  - type: 'use'
    text: '第 1 页是操作提示：F9 可快速打开暗杀界面；第一个谜题的 0 输不进电话里是正常情况；全输完但电话没拨通可能是出错；并提示下一页是剧透。第 2 页直接给出两个谜底：0271 和 193896。'
    source: '据 MentorNote.cs:224-241;Localization/zh.csv:1336-1344,1523-1526'
  - type: 'limit'
    text: '只有销赃人开局会投递：从第 2 天起且整档还没给过时自动发 1 本，放前柜台，放不下就进背包；整档只发一次（记录在 Save.MentorNoteGave）。'
    source: '据 MentorNote.cs:100-166;Visits.cs:81;MarketRequestRefreshPatch.cs:5-14'
sources:
  - source: '第 2 天自动投递'
    detail: '读档（Visits.OnGameLoaded）和每天开始（PlayerStore.BeginDay 的 MarketRequestRefreshPatch 后置）都会调用 MentorNote.Tick；销赃人开局下 MentorNoteGave 为 0 且 Bg.Day() >= 2 时置 1 并调用 Give(1)，把导师笔记放前柜台，放不下进背包；之后再不会发.(据 MentorNote.cs:100-166;Visits.cs:81;MarketRequestRefreshPatch.cs:5-14)'
    probability: '整档一次'
related:
  - 'bg_blank_card'
  - 'bg_sudoku_note'
  - 'bg_peer_card'
notes: '价格 0，占 2×3 格；DOCUMENT + IMPORTANT_ITEM；双击阅读不消耗；源码把笔记内容拆成第 1 页四条线索和第 2 页两条谜底，旧存档缺回调时由 RebindCards 补绑 MentorNote.Rebind.(据 MentorNote.cs:35-73,168-174,224-241;Contraband.cs:2500-2503)'
---
