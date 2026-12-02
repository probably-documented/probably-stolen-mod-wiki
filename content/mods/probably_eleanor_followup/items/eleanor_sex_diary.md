---
item_id: 'eleanor_sex_diary'
mod: probably_eleanor_followup
title: ''
usage:
  - type: 'activate'
    text: '双击或在物品栏里激活，打开「日记」小册子：关系、开发、生活、换装、提示几部分都在里面，相当于随时查她的状态'
    source: '据 ItemRegistry.cs:146-151、HomeDiary.cs:284-313、:349-353'
  - type: 'story'
    text: '两条线住进店里、剧情进入新家阶段时自动生成一本放进后柜台（没有后柜台就放柜台），之后不再重复生成；她没有入住时激活只会显示「日记还没启用」的提示'
    source: '据 HomeState.cs:905-968、:1592-1615、HomeDiary.cs:286-293'
  - type: 'collect'
    text: '文档类、带重要标记，标价 0；没有别的用途，也不会被自动进货补进店里'
    source: '据 ItemRegistry.cs:137-145、HomeStock.cs:107'
sources:
  - source: '新家自动发放'
    detail: '进入新家初始化（InitializeForBranch）时调用 SpawnDiaryIfNeeded：玩家还没有这本日记就创建一本、设为已拥有，并放到后柜台或柜台上'
    probability: '住进店里（剧情第 6 阶段）即得（据 HomeState.cs:1592-1615）'
  - source: '数据'
    detail: '价格 0、占 2×3；类型 DOCUMENT；带 IMPORTANT_TAG；日记书本身是 eleanor_sex_diary_book'
    probability: '据 data/mods/probably_eleanor_followup.json 与 ItemRegistry.cs:137-145'
related:
  - 'eleanor_note'
  - 'eleanor_little_toy'
  - 'eleanor_perfume'
notes: '日记内容会实时读取她的状态和换装、生活数据；未进入新家阶段时打开只有提示文字。'
---
