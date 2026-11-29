---
item_id: 'gofishing_nautilite'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '放在物品栏里激活会打开螺石检查界面；未开皮时先用放大镜开皮，揭晓品种与品级，之后才能切割与精磨'
    source: '据 TackleShop/NautiliteRuntime.cs:355-369; TackleShop.Logic.Nautilites/NautiliteRules.cs:114-123'
  - type: 'process'
    text: '开皮后最多切 3 刀，每刀占一个切口：可能切出石面（0）、宝石（1–4）或常见矿物（5–7）；切完可精磨 3 轮，裂 0–3 处的成品系数分别为 120%/95%/75%/60%'
    source: '据 TackleShop.Logic.Nautilites/NautiliteRules.cs:125-149,151-201,244-283'
  - type: 'sell'
    text: '未开皮按产地的原石供货价 261 计；已开皮按品种与品级的基础价值、切出的宝石与矿物、精磨裂数重算，商人出售时再在参考价上加 15%'
    source: '据 TackleShop.Logic.Nautilites/NautiliteRules.cs:66-74,224-283; Fishing.Nautilites.json:2,198-217'
  - type: 'limit'
    text: '精磨进行中的螺石会被标成不可转售，也不能拿去商栈议价，必须先把这一轮精磨做完'
    source: '据 TackleShop/NautiliteRuntime.cs:283-290; TackleShop/NautiliteBarterPatch.cs:1-18'
sources:
  - source: '螺石采集商到店'
    detail: '自然到店间隔随天数缩短：15 天前 4–6 天、15–29 天 3–5 天、30 天后 2–4 天；每次带 6–8 颗已开皮螺石，首颗必为常品，另有劣品与佳品/典藏的抽签，30% 概率预切一刀。付 150 信用点可加急到次日（据 TackleShop.Logic.Nautilites/NautiliteRules.cs:39-64; TackleShop/NautiliteRuntime.cs:376-452; TackleShop/NautiliteContactService.cs:50-95; Fishing.Nautilites.json:88-102）'
    probability: '每次 6–8 颗；佳品/典藏按 20% 高货概率或每 3 次到店保底一次'
related:
  - 'gf_nautilite_grinder'
  - 'tackle_shop_nautilite_manual'
  - 'gf_fishery_terminal'
notes: '占 2×2 格，类型 MATERIAL；名称、图标、价格与风味随开皮结果变化，数据里记的是未开皮形态。品种有重盐、沉毒、虹蚀三种，品级 1–4；产地为极光与林冠，原石供货价均为 261（据 TackleShop/NautiliteRuntime.cs:95-110,233-245; Fishing.Nautilites.json:120-250）'
---
