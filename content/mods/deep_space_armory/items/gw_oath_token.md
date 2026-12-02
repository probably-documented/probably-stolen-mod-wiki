---
item_id: 'gw_oath_token'
mod: 'deep_space_armory'
usage:
  - type: 'story'
    text: '柜台上有少女客户时激活（双击）它，会问她要不要立誓；能立誓的只有代理人、破坏者、白烨戈、刽子手四人，好感要 100，刽子手还得先走完第五章（选「留在这」或「我罩着你」之后）。条件不够会提示没有可以誓约的对象、好感还没有到 100 或已经和她誓约过，token 不扣。'
    source: '据 OathContent.cs:17-20、OathService.cs:13、OathService.cs:42-53、OathService.cs:55-94'
  - type: 'drag-target'
    text: '也可以把它拖到店里的「刽子手（Q版）」小人上，效果等同对刽子手立誓，同样要第五章完成、好感 100；拖到别的物品上不会有反应。'
    source: '据 OathContent.cs:21-29、OathService.cs:96-128'
  - type: 'story'
    text: '在确认框点「为她戴上」后扣 1 枚（叠着就减一层），写下 gw_oath_<角色 id> 标记、把「誓约证书 · 角色名」送进店里、夜记记一笔，并把任务板恋爱系列的进度刷新成已立誓人数；点「再等等」什么都不会发生。'
    source: '据 OathService.cs:130-162、OathWindow.cs:133-156、Achievements.cs:132-158'
sources:
  - source: '任务板恋爱系列'
    detail: '「恋爱上瘾」「脚踏两条船」「我的翅膀，很多」三张单的奖励都是誓约之证：立誓 1 人给 1 枚、2 人给 1 枚、7 人给 12 枚；进度实际按已立誓人数算（任务条件文案写的是完成剧情线），在任务板上领取后逐件送到店里，放不下就留到下次（据 JobBoard.cs:301-348、JobBoard.cs:889-902、JobBoard.cs:1432-1500、Achievements.cs:146-158）。'
  - source: '铁血心意礼包'
    detail: '铁血声望到 100 后，代理人的礼包左格 2×2 里放着一枚，右边是兵蚁；礼包一个存档只送一次（据 Suppliers.cs:2321-2369、GiftBox.cs:62-105）。'
related:
  - 'gw_oath_certificate'
  - 'gw_chibi_executioner'
  - 'gw_gift_ironblood'
  - 'gw_guard_ant'
notes: '价格 0、占 2×2，类型 LUXURY_ITEM，没有别的标记；丢进垃圾桶也不会被清走，卖不出钱。可立誓名单写死在源码里，目前只有四人（据 OathContent.cs:14、OathService.cs:13、TerminalTrashPatch.cs:8-13）。'
---
