---
item_id: 'gw_chibi_executioner'
mod: 'deep_space_armory'
usage:
  - type: 'mod'
    text: '放在网格库存里会自己走动：绕开其他物品，在所在的库存格里找空位，播放等待、坐下、躺下与被拖拽的动画；每 70 到 150 秒说一句，0.35 秒内左键点两下触发点击台词。'
    source: '据 ChibiDollDef.cs:8-58、ChibiIdle.cs:397-482、ChibiIdle.cs:836-960、ChibiClickCatcher.cs:7-50'
  - type: 'mod'
    text: '有访客到店时会开口：稻草人与猎手各有一条专属台词，其他访客只触发通用的到店事件，不会让它说话。'
    source: '据 ChibiDolls.cs:7-30、ChibiVisitorArrivedPatch.cs:7-25、ChibiIdle.cs:587-630'
  - type: 'use'
    text: '把 gw_oath_token 拖到它身上，刽子手好感到 100 时可以立誓；立誓消耗一枚令牌，并给一张写着刽子手名字的誓约证书。'
    source: '据 OathContent.cs:21-31、OathService.cs:96-128、OathService.cs:130-160'
sources:
  - source: '刽子手第五章「留下」结局'
    detail: '第五章赏金通知那天选留下，她把 Q 版小人交给你，同时好感设为 100、铁血声望加 5、治安部声望减 20，并置上 gw_exec_gone（据 ExecutionerStory.cs:1441-1460、ExecutionerStory.cs:1528-1545）。'
related:
  - 'gw_oath_token'
  - 'gw_oath_certificate'
  - 'gw_ironblood_note'
notes: '价格 0、占 4×4；没有 FOOD 或 MACHINE 类型。动画帧按 gw_chibi_executioner_ 前缀加载，默认 4 格大小、60 ms 一帧，待机三组权重为 12、4、1（据 ChibiDollDef.cs:45-76、ChibiPet.cs:21-33）。'
---
