---
item_id: 'disasterday_asimov'
mod: 'disaster_day'
usage:
  - type: 'story'
    text: '第三章埃莉诺藏了个发病的人，她问「你那里有什么能让他撑下去的东西吗」时，身上带着这支才会出现「这个你拿去（阿斯莫夫）」：交出去物品被销毁，病人安静了整整两天，之后又发作但比之前轻，她回头会问还能不能弄到更多'
    source: '据 DisasterDayEvents.cs:5699-5722, zh.csv:341-360'
  - type: 'drag-target'
    text: '登记成注射剂（injector、医疗标签、医疗熟练度），可以拖到人身上当针剂用；本 mod 没为它写专门的注射效果，剧情里那一次也不是靠注射判定生效'
    source: '据 DisasterDayItems.cs:230-237'
  - type: 'sell'
    text: '医疗品兼管制品（违禁等级 1），标价 350，收医疗品的客人会买；带灯塔厂商标记'
    source: '据 DisasterDayItems.cs:229-236'
sources:
  - source: '尤大离别前留下的谢礼'
    detail: '可疑的研究员（尤大）先把白色医疗箱寄放在店里，回来取箱子的那场告别上把一支阿斯莫夫放到柜台当谢礼，同一场还会留下灯塔二级样本箱；旧存档跳过这段时，开店会补发一支（据 DisasterDayEvents.cs:5410-5426, :5015, zh.csv:289-299）'
    probability: '剧情固定给一支'
related:
  - 'disasterday_asimov_final'
  - 'disasterday_blue_needle'
  - 'disasterday_lighthouse_med_box'
  - 'empty_syringe'
notes: '价格 350，占 4×1 格，管制品等级 1；描述自己写着还在实验阶段，完成版见 disasterday_asimov_final（据 DisasterDayItems.cs:229-236）。'
---
