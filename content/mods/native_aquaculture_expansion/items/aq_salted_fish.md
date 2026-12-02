---
item_id: 'aq_salted_fish'
mod: 'native_aquaculture_expansion'
usage:
  - type: 'eat'
    text: '可直接食用，热量沿用原料的千卡：鱼尸按自身的鱼尸热量、鱼肉片按切片后的热量算，不是固定的 400 千卡；腌制只减慢腐败，不会把原料的新鲜度补回来'
    source: '据 ProcessingJob.cs:151,301-302;Freshness.cs:111-117'
  - type: 'sell'
    text: '成品价值在取出时按原料价的 140% 结算，向下取整且最低 1，80 只是未被覆盖时的默认价，所以腌一条贵的鱼比腌普通鱼更值钱'
    source: '据 ProcessingJob.cs:149-151,301;ProcessingProducts.cs:23'
  - type: 'limit'
    text: '已经腌过的肉不能再进腌制台，完全腐烂的原料在开局检查时就被拒绝；盐腌肉每两晚才掉 1 点新鲜度，初始 13 点，比生鲜耐放得多'
    source: '据 ProcessingJob.cs:122-125;Freshness.cs:22,190'
sources:
  - source: '腌制台加工'
    detail: '1 份鱼尸、鱼肉片或鼠肉加 1 份食用盐，点开始加工后原料立即消耗，经过 2 晚才可取出，不需要空罐头盒；成品槽被占时取不出，下次加工前要先清空；据 ProcessingJob.cs:26,120-132,235-255;BriningStation.cs:106-135'
    probability: '每批 1 件'
related:
  - 'aq_salt'
  - 'aq_brining_station'
  - 'aq_salted_rat'
  - 'aq_quality_caviar'
notes: '价格按原料 140% 结算（默认 80），占 2×2 格，带 FOOD 与 PROCESSED_FOOD；初始新鲜度 13，制成当天不下降，之后每两晚减 1，完全腐烂后不能食用、投喂或再加工（据 ProcessingProducts.cs:15-29;Freshness.cs:22,139-152,190;AquacultureHandbook.cs:225）。'
---
