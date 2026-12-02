---
item_id: 'disasterday_mania_guide'
mod: 'disaster_day'
usage:
  - type: 'use'
    text: '放进可激活槽位点开，弹出灯塔的辨别页：眼白整片泛红、整张脸发红、红斑扩散到脖子并浮起青筋；言行一侧写的是情绪忽高忽低、前一句骂人下一句大笑、自言自语坐立不安、抓头抓手臂，末尾注明「有暴躁症的样子，再加上这些特征，才是狂躁症」'
    source: '据 DisasterDayItems.cs:406-430, DisasterDayRageGuide.cs:132-149, zh.csv:587-591'
  - type: 'story'
    text: '第三章姜智安来请你夜里去检疫站帮忙，无论选「我会去」还是「让我想想」，她都会把这张新版指南留下，顺手解锁了夜间空间站'
    source: '据 DisasterDayEvents.cs:1617-1633, zh.csv:719-731'
  - type: 'limit'
    text: '橙色按钮不是靠这张纸解锁的：解禁用的是第三章遇到第一个狂躁症客人时置下的标记，指南是那之后一步（姜的请求）才到手，它只负责告诉你该怎么认'
    source: '据 DisasterDayEvents.cs:1145-1152, :915-919, StationDirector.cs:633-640'
  - type: 'limit'
    text: '只给一次：那场对话的选项只要走过一遍，就算之后重开也不会再发第二张，翻旧账得靠自己留着'
    source: '据 DisasterDayEvents.cs:1617-1625'
sources:
  - source: '姜智安的请求'
    detail: '第三章「姜的请求」这一场，两个选项都通向同一份指南，连同解锁检疫站的标记一起给；同一场里她还会说明橙色键代表狂躁症（据 DisasterDayEvents.cs:1617-1633, zh.csv:719-731, zh.csv:516）'
    probability: '剧情固定给一张'
related:
  - 'disasterday_rage_guide'
  - 'disasterday_berserk_guide'
  - 'disasterday_unknown_blood'
notes: '价格 50，占 2×2 格；带指南纸标签与重要物品标记，和暴躁症、狂暴症两张指南同一套版面，只换标题、症状图与措辞。落款是灯塔防疫专线 11902（据 DisasterDayItems.cs:417-421, DisasterDayRageGuide.cs:121-149, zh.csv:181-182）。'
---
