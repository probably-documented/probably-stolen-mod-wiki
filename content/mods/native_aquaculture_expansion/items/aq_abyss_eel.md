---
item_id: 'aq_abyss_eel'
mod: 'native_aquaculture_expansion'
usage:
  - type: 'use'
    text: '只能从深海钓点捞上来: 0-44 的掷点出它, 前提是水产养殖 II 已解锁并随身带着重型深海钓竿与高级保压活鱼箱'
    source: '据 FishingLoot.cs:13-23、FishingRules.cs:19-26'
  - type: 'use'
    text: '带深海标记, 长期饲养只能进高压深水养殖舱; 放进普通养殖缸会吃到适配差 -60 活力, 每夜还按最大健康的 20% 额外掉血'
    source: '据 DeepSpeciesRegistry.cs:129-136、EcologyRules.cs:14-17、EcologyRules.cs:60-62'
  - type: 'use'
    text: '成长、投喂、繁殖与活体取卵全部沿用原版鳗鱼的那套参数, 只是换了品种 id 与名字; 鱼卵与鱼苗 id 也照抄原版鳗鱼'
    source: '据 DeepSpeciesRegistry.cs:18-108'
  - type: 'limit'
    text: '活鱼不能进腌制台, 供货商也不卖它的鱼苗或成鱼; 要吃要卖都得先走原版的宰杀或取卵流程'
    source: '据 ProcessingJob.cs:120-130、DeepSpeciesRegistry.cs:9、AquacultureSupplier.cs:61'
sources:
  - source: '深海钓点'
    detail: '抛竿掷 0-99, 落在 0-44 时拿到深渊鳗鱼; 深海每次抛竿扣 3 点耐久, 每个钓点每晚最多 3 次. (据 FishingLoot.cs:13-23、FishingLocations.cs:63-65)'
    probability: '45%'
related:
  - 'aq_pressure_sturgeon'
  - 'aq_pressure_chamber'
  - 'aq_deep_rod'
  - 'aq_pressure_live_box'
notes: '数据里没有标价与占地(活鱼按原版鱼类规则走, 待补充); 风味文案写的是「栖息在深海的鱼类，需要高压养殖环境。」, 热泉鲟鱼共用同一句. (据 DeepSpeciesRegistry.cs:15、ExtensionItemDirectory.cs:175-188)'
---
