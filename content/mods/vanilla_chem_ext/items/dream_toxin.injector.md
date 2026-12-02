---
item_id: 'dream_toxin.injector'
mod: 'vanilla_chem_ext'
usage:
  - type: 'craft'
    text: '化学制剂成型机新增的成品配方:容器里要有 5000 微升(5 毫升)梦魔菌毒素,且必须干燥(水和酒精都蒸掉);成型后由成型机按实际纯度打上纯度特征,纯度档位再改售价。'
    source: '据 ToxinProduct.cs:43-57;GradeProductPatch.cs:11-15'
  - type: 'sell'
    text: '基础价 150,纯度决定价格修正:99% 及以上实验室纯 +135%,90% 及以上药用级 +85%,80% 及以上接近药用 -60%,60% 及以上街头标准 -90%,45%/30%/更低一律 -95%;药用级以下卖不出正价。'
    source: '据 ToxinProduct.cs:73-100;GradeProductPatch.cs:11-15'
  - type: 'drag-target'
    text: '登记为注射剂:带 injector 标签、医疗标签和医疗熟练度,可以拖到角色身上注射;源码只给了这套标记和 1000 点 bonusAccuracy,没写注射后的具体效果。'
    source: '据 ToxinProduct.cs:23-29'
sources:
  - source: '化学制剂成型机'
    detail: '唯一来源:往成型机里放 5000 微升干燥的梦魔菌毒素,选「梦魔菌毒素注射剂」配方输出;装水或酒精都会因为 isRequireDry 而不成立(据 ToxinProduct.cs:47-56)'
related:
  - 'dream_toxin.formula'
  - 'vce_hplc'
  - 'vce.advanced_chem_guide'
  - 'vce_incapacitant_vial'
notes: '基础价 150,占 4×1 格;纯度特征走 CATEGORY_CHEMICAL_PURITY,阈值 99%/90%/80%/60%/45%/30%/更低共七档,价格修正见用途。(据 ToxinProduct.cs:9,22,73-111;数据 shape 4×1)说明里写「只有药用级以上才能通过诊所验收」(zh.csv:3),但本 mod 的代码没有给注射剂写专门的诊所拒收判定,这条门槛只落地为纯度价格修正。'
---
