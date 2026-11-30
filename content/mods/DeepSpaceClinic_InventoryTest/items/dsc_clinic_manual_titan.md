---
item_id: 'dsc_clinic_manual_titan'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '七页：全身机械化档案、总成与三个部件、制造材料、三页操作、麻醉。手术按双臂 → 双腿 → 脊髓连续做：左右肩各切离、接线、就位、用固定钉收尾，腿部接肌腱并校正张力，脊髓接神经信号；每换一个部位都要重新消毒、铺巾。'
    source: '据 TestMod.cs:15657-15690、15855-15890、16123-16136'
  - type: 'craft'
    text: '制造页列材料：金属锭×12、稀有矿石×4、稀有电子元件×3、超科技电子元件×1，外加必需且不消耗的外星科技助焊剂；一次加工从出货口出总成加机械臂、机械腿、脊髓核心四件 3×3，出货口没四个位置不开工也不扣料。'
    source: '据 TestMod.cs:15873-15890、16490-16500、16520-16575、AdamFinale.cs:23-29'
  - type: 'limit'
    text: '货架要等荒坂提案推进到「警示」之后（RecipeUnlocked）才放这本书；手术强制真实麻醉纯度 ≥90%，不满直接不能开台，报酬 30000 C。'
    source: '据 TestMod.cs:17194、918-928、1589、16855'
  - type: 'order'
    text: '维克托夜间诊所 10000 C，属「手术手册」档；义体金刚原胚另售 5000 C。'
    source: '据 ViktorShopCatalog.cs:85、89'
sources:
  - source: '荒坂终局线'
    detail: '先完成荒坂提案并与维克托谈话，制造与手术才会开放；书和原胚此前即便有钱也不在货架上。(据 TestMod.cs:17194、AdamFinale.cs:43、TestMod.cs:16494-16499)'
  - source: '维克托夜间诊所'
    detail: '条件满足后在货架用 10000 C 买，约半秒补回一本；同一排的原胚 5000 C。(据 ViktorShopCatalog.cs:85、89、TestMod.cs:17242-17249)'
related:
  - 'dsc_clinic_mold_titan'
  - 'dsc_clinic_titan_full'
  - 'dsc_clinic_titan_arms'
  - 'dsc_clinic_flux_alien'
notes: '占 2×2、标价 10000，是全部手术手册里最贵的一本；原胚 5000 C，装上外星助焊剂后普通义体也能稳定出军用级，这本只对应义体金刚总成（据 TestMod.cs:5862-5864、ViktorShopCatalog.cs:85、89、BasicForge.cs:188-197）。'
---
