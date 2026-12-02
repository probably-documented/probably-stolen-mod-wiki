---
item_id: 'ani_pod_transcript'
mod: 'ani_companion'
usage:
  - type: 'use'
    text: '在柜台上翻开阅读：一本 3 页的纸书，可以左右翻页，页脚显示页码；正文是她在充电舱里录给店主的留言，不是任务道具'
    source: '据 Books/ani_pod_transcript.json:1-69'
  - type: 'contents'
    text: '三页依次是「阅后即焚」「我也一样」「万一呢」：她说自己翻到太阳系那段停住了，把这种感觉叫爱；以后你要是换站走远，别再丢下她，真要带上她就当货物算'
    source: '据 Books/ani_pod_transcript.json:17-62'
  - type: 'limit'
    text: '语音只有一条英文录音 pod_voice_en，中文玩家听到的也是英文，具体内容只能看抄本；物品单价 0、标成重要物品，属于 DOCUMENT'
    source: '据 AniPodVoice.cs:13、AniPodVoice.cs:46-58；Books/ani_pod_transcript.json:64-69'
sources:
  - source: '充电舱独白'
    detail: '买下 1200 的后间改造后，在储物间的充电舱上连续点 5 次、两次间隔不超过 1.5 秒，听完独白；抄本先进背包，背包满了放柜台，都放不下就销毁'
    probability: '每个存档 1 本，听过就记为 pod_voice_played，不能重来（据 AniPodVoice.cs:13-15、AniPodVoice.cs:23-44、AniPodVoice.cs:46-104）'
related:
  - 'ani_bear_sticker'
  - 'ani_mech_heart'
  - 'ani_miner'
notes: '单价 0、DOCUMENT、共 3 页；书页用 notebook_manual 背景，书名中英双语「独白抄本 / Voice Transcript」，item 里标了 important（据 Books/ani_pod_transcript.json:2-6、Books/ani_pod_transcript.json:64-69）。'
---
