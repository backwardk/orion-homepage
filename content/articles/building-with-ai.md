<!-- zh -->

## 和 AI 一起做工具：我学到的四件事

我不是科班出身，也不会说自己“会编程”。这一年里做的几个工具——一个值班日报平台、一个缺陷闭环台账、一个本地视频收藏启动台——代码大部分是 AI 写的。

但它们都在真实场景里被用着。回头看，我真正做的事情，几乎都和写代码无关。

### 一、先把规则写清楚

做值班日报平台时，最花时间的不是界面，而是那些看起来很小的规则：

- **未填写不等于 0。** 空值就是空值，图表断线显示，统计里算作“未填写”。
- **值班日以白班开始为准。** 零点到早上八点，属于上一个值班日的夜班。
- **口径没确认，就只记录、不推算。** 我专门列了一份“待确认事项”，系统在这些地方只如实记录，并在界面上标出“待确认”。

AI 很擅长把规则变成代码，但它不会替你决定规则。规则含糊，它就会自信地写出一个错的版本。

### 二、先划边界：什么绝对不能做

每个工具我都先写下“不能做”的事：

- 视频收藏工具从收藏里移除视频，**永远不删除原文件**；资料库读取失败时进入只读模式，优先从备份恢复，而不是用空数据覆盖。
- 缺陷台账里，AI 只能作为只读辅助，**不能自动修改、复查或结案**。
- 日报的历史记录默认只读，修改需要授权、填写原因，并留下审计记录。

边界写清楚以后，很多“聪明的”功能反而不需要了。

### 三、让另一个 AI 来审

日报平台准备上线前，我让 AI 以只读方式做了一次独立代码审查。它找出了两个会阻断上线的问题：离线草稿恢复后，可能在用户确认前就自动提交本机的值；冲突对话框点“取消”，会默认采用“我的版本”。

这两个问题在演示里完全看不出来。修完一共七项发现之后，又做了一轮复审和验收测试。

我从中学到的是：**界面好看不等于可靠。**做出来只是一半，另一半是证明它没有问题。

### 四、小步走，每一步都能撤回

视频收藏工具从 0.13 一路改到 0.16.10，每个版本只做几件事，每次都写更新记录。撤销最多保留 20 步，所有整理操作都能撤回。

小步走的好处是：哪一步出了问题，都知道该往回退到哪里。

### 最后

做这些工具，让我学会了一件事：把一个模糊的麻烦，拆成清楚的规则、边界和验收标准。

这件事，大概比会写代码更难，也更有用。

<!-- en -->

## Building Tools with AI: Four Things I Learned

I didn't study computer science, and I wouldn't say I "can code". Over the past year I've built a few tools: a duty-log platform, a deficiency-tracking ledger and a local video launcher. AI wrote most of the code.

But they are all used for real. Looking back, almost everything I actually did had little to do with writing code.

### 1. Write the rules down first

What took the longest on the duty-log platform wasn't the interface. It was rules that look small:

- **Blank is not zero.** An empty value stays empty; charts break the line and stats count it as "not filled".
- **A duty day starts with the day shift.** Midnight to 8 a.m. belongs to the previous duty day's night shift.
- **If a definition isn't confirmed, record but don't infer.** I kept a list of open questions, and in those places the system only records what it's given and flags it as "to confirm".

AI is good at turning rules into code, but it won't decide the rules for you. Give it vague rules and it will confidently write the wrong version.

### 2. Draw the boundaries: what must never happen

For each tool I first wrote down what it must not do:

- Removing a video from the collection **never deletes the file**. If the library fails to load, the app goes read-only and restores from backup rather than overwriting with empty data.
- In the deficiency ledger, AI may only assist read-only. It **can't edit, review or close items** on its own.
- Past duty logs are read-only by default. Editing needs authorisation and a reason, and leaves an audit trail.

Once the boundaries were clear, many "clever" features turned out to be unnecessary.

### 3. Have another AI review it

Before the duty-log platform went live, I had AI run an independent, read-only code review. It found two launch-blocking problems: after restoring an offline draft, local values could be submitted before the user confirmed; and cancelling the conflict dialog silently chose "my version".

Neither was visible in a demo. After fixing all seven findings, there was a second review and an acceptance test.

The lesson: **a good-looking interface isn't the same as a reliable one.** Building it is half the work; proving it works is the other half.

### 4. Small steps, each one reversible

The video launcher went from 0.13 to 0.16.10. Each version did only a few things, and each got a changelog entry. Undo keeps up to 20 steps, and every organising action can be reversed.

Small steps mean that when something breaks, you know exactly where to step back to.

### Finally

Building these tools taught me one thing: how to take a vague annoyance and break it into clear rules, boundaries and acceptance criteria.

That is probably harder than writing code, and more useful.
