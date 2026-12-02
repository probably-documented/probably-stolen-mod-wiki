---
item_id: 'aq_quality_caviar'
mod: 'native_aquaculture_expansion'
usage:
  - type: 'process'
    text: '腌制台精制：蛋白槽放 1 份普通鱼子酱（id 为 caviar），配 1 份食用盐和 1 个空罐头盒，点开始加工后三件原料当场消耗，2 晚后从成品槽取出；配方只认鱼子酱成品，鲟鱼卵会被拒绝'
    source: '据 CaviarRecipe.cs:7-35;ProcessingJob.cs:108-117,26'
  - type: 'sell'
    text: '基础价 480；同一模板的其它品质档按优质 300、普通 180、劣质 70 结算，名称前缀也跟着品质字段变'
    source: '据 ProcessingProducts.cs:41-63'
  - type: 'eat'
    text: '带 CANNED_FOOD_TAG 的罐头食品，走原版鱼子酱的品质机制，不套用本 mod 给生鲜鱼肉准备的腐败计时；具体热量与食用效果沿用原版鱼子酱，待补充'
    source: '据 ProcessingProducts.cs:30-38,61;Freshness.cs:82'
sources:
  - source: '腌制台精制'
    detail: '每批固定产出品质 3 的高级鱼子酱，加工期间不能换料，成品不能再投入本配方（配方只收 caviar），下次加工前要先清空成品槽；据 ProcessingJob.cs:26,57-64,209-233,295-298;BriningStation.cs:106-135'
    probability: '每批 1 件'
related:
  - 'aq_salt'
  - 'aq_empty_can'
  - 'aq_brining_station'
  - 'aq_pressure_sturgeon'
notes: '价格 480（品质 3 档），没有独立图标与尺寸，贴图和形状沿用原版鱼子酱；品质存在 BERRY_CONDITION_INT，读档时按存档值重算名称与价格，只有品质 3 直接叫高级鱼子酱（据 ProcessingProducts.cs:30-38,41-78）。'
---
