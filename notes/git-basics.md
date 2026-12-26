# Git 基础操作笔记

## 日常流程

1. `git status` 查看工作区状态
2. `git diff` 查看未暂存的修改
3. `git add <文件>` 暂存指定文件
4. `git diff --cached` 查看将提交的内容
5. `git commit -m "说明"` 创建提交

## 查看历史

- `git log --oneline`：简洁的提交历史
- `git log --stat`：显示每次提交改动的文件
- `git ls-files`：列出已跟踪的文件

## 安全习惯

- 提交前用 `git diff --cached` 确认内容
- 不把密钥和缓存文件加入版本控制
- `.gitignore` 可以提前排除这类文件
