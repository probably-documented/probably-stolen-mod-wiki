---
item_id: 'aq_salted_rat'
mod: 'native_aquaculture_expansion'
usage:
  - type: 'craft'
    text: '在腌制台的原材料格放一份鼠肉(MEAT_TYPE_TAG 为 ANIMAL_RAT 的肉)、盐格放一份食用盐, 点「开始加工」; 不用空罐头盒, 睡两觉满 2 天后点「取出成品」'
    source: '据 BriningStation.cs:110-111、ProcessingJob.cs:120-130、ProcessingJob.cs:57-64'
  - type: 'eat'
    text: '成品是加工食品(FOOD/PROCESSED_FOOD), 热量按投入鼠肉的热量重写(模板默认 400 千卡只用于目录里的空实例); 带盐腌标记, 每两晚才掉 1 点新鲜度, 比生鲜耐放'
    source: '据 ProcessingProducts.cs:19-24、ProcessingJob.cs:151、ProcessingJob.cs:299-306、Freshness.cs:187-191'
  - type: 'sell'
    text: '卖价按投入鼠肉的价值加四成重算(整数取整), 目录里的 80 只是模板价; 原料越贵成品越贵'
    source: '据 ProcessingProducts.cs:23、ProcessingJob.cs:149-151、ProcessingJob.cs:299-301'
  - type: 'limit'
    text: '已经腌过的肉带 AQ_SALTED_TAG, 再放进腌制台会被拒收, 只能吃掉或卖掉'
    source: '据 ProcessingJob.cs:120-130'
sources:
  - source: '腌制台加工'
    detail: '鼠肉与食用盐各 1 单位进同一个加工槽, 2 天出一件盐腌鼠肉; 鼠肉靠原版屠宰分切得到, 本拓展只让切下的肉继承原尸体的新鲜度. (据 BriningStation.cs:65-67、ProcessingJob.cs:111、ProcessingJob.cs:260-268、RatMeatPatch.cs:6-14)'
related:
  - 'aq_salted_fish'
  - 'aq_brining_station'
  - 'aq_salt'
  - 'aq_quality_caviar'
notes: '基础价 80, 占地 2×2; 原料完全腐烂或带垃圾级污染标记时不能开加工; 朊病毒标记随原料一并继承到成品. (据 ProcessingProducts.cs:23、ItemFootprints.cs:51-54、ProcessingJob.cs:94-101、ProcessingJob.cs:152、ProcessingJob.cs:303-306)'
---
