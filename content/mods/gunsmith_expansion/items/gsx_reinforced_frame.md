---
item_id: 'gsx_reinforced_frame'
mod: 'gunsmith_expansion'
usage:
  - type: 'drag-target'
    text: '装进任意一个特殊槽（special1-3）：可靠性 +30、后坐力控制 +10、人机工效 −10，火力、风格、精度不变；所有枪都开 3 个特殊槽，装哪里效果一样。'
    source: '据 GunsmithExpansion/GunMods.cs:59、GunMods.cs:65-104、GunsmithExpansion/Guns.cs:145-147'
  - type: 'limit'
    text: '它不参与互斥组：gsx_finish 只锁抛光套筒与黄金镶嵌，强化框架可以和这两件以及比赛扳机一起并装；真正的限制只是一把枪只有 3 个特殊槽。'
    source: '据 GunsmithExpansion/GunMods.cs:62、GunMods.cs:91-94'
  - type: 'sell'
    text: '散装放在柜台上时，改装爱好者会给它额外加价 10%——它在 MOD_RANK 里登记为 1 级，加价直接抬升这件配件的预估值。'
    source: '据 GunsmithExpansion/Workshop.cs:136-146、Workshop.cs:488-513'
sources:
  - source: '维克丝的军械库'
    detail: '1 级货，签下合同 I 后挂板，标价 170；她的板子只卖不收。（据 NightShop.cs:74、NightShop.cs:577-609）'
  - source: '零件箱'
    detail: '常见配件表权重 5，该表总权重 117；开完 2 件常见件后还有 15% 概率再抽一次稀有表，那里权重 10、总权重 72。（据 Crates.cs:30-53、Crates.cs:55-66、Crates.cs:318-330）'
    probability: '常见 5/117；另有 15% 追加一次稀有 10/72'
  - source: '自行打印'
    detail: '用强化框架芯片（gsx_modchip_reinforced_frame）在打印机里打：进度 40，吃 4 块废金属，要求金属打印模组，出一件强化框架。（据 Production.cs:89-97、Production.cs:127-145）'
related:
  - 'gsx_modchip_reinforced_frame'
  - 'gsx_polished_slide'
  - 'gsx_overpressure_kit'
  - 'gsx_match_trigger'
notes: '价格 120、占 1×1；GUN_MOD 特殊槽件，无违禁（据 GunMods.cs:59、GunMods.cs:91-94）。芯片售价 420、芯片本体价值 350（据 NightShop.cs:148、Production.cs:89-97）。'
---
