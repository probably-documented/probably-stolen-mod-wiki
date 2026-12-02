# prompt 组装

这是给子代理的 prompt 块库. 块是素材, 不是最终稿.

## 参考稿不是最终稿

脚本按默认组合拼出的 `*.prompt.reference.md` 只是起点. 主 agent 必须按这一批的
实际任务选块、补全、改写, 允许大范围改写:

- 增删块, 例如这一批没有机制内容就去掉机制块;
- 改措辞, 把通用规则换成这一批的源码线索和注意事项;
- 补这一批特有的输入, 例如某个字段只在某个文件里;
- 参考稿与实际需求偏离时, 以实际任务为准, 不硬套参考稿.

组装后的 prompt 至少覆盖下面十节. 十节是内容底线, 不是格式模板; 顺序可以重排,
可以合并, 可以补充.

## 十节要素

1. 角色与目标
2. 工作目录与边界
3. 输入
4. 输出
5. 字段规则
6. 写作要求
7. 完整示例
8. 自检清单与命令
9. 返回格式
10. 失败处理

## 默认组合

| 任务 | 默认块 |
|---|---|
| 声明分析 | base, declaration, rules-sources, self-check-declaration |
| 一批物品词条 | base, item-batch, rules-frontmatter, rules-sources, example-item, self-check |
| 一篇机制页 | base, mechanic, rules-sources, example-mechanic, self-check |

主 agent 按任务增删. 单件小修不必走块库, 直接给一条短指令即可.
