<!-- zh -->

## 和 AI 一起做工具：我学到的四件事

我不是科班出身，也不敢说自己“会编程”。这一年里亲手立起来的几样小工具——一个值班日报平台、一个缺陷闭环台账、一个本地视频收藏启动台——一行行代码，大多出自 AI 之手。

可它们都在真实的日子里被用着。回头看，我真正做的那些事，几乎都与写代码无关。

### 一、先把规矩立清楚

做值班日报平台时，最费心思的不是界面，而是那些看上去微不足道的规矩：

- **未填写，不等于 0。** 空着就是空着；图表在那里断开，统计里记作“未填写”。
- **值班日，从白班开始算起。** 零点到早上八点，仍属于前一个值班日的夜班。
- **口径未定，只记录，不推算。** 我专门列了一份“待确认事项”，系统在这些地方只如实落笔，并在界面上标出“待确认”。

AI 很会把规矩翻译成代码，却不会替你决定规矩。规矩一含糊，它便会信心十足地写出一个错的版本。

### 二、先划好边界：什么绝不能做

每做一样工具，我都先写下它“不能做”的事：

- 视频收藏工具从收藏里移除视频，**永远不碰原文件**；资料库读不出来时，宁可退成只读、先从备份里找回，也不拿一份空数据去覆盖。
- 缺陷台账里，AI 只能在一旁只读辅助，**不能自作主张地修改、复查或结案**。
- 日报的旧记录默认只读；要改，须经授权、写明缘由，并留下审计的痕迹。

边界划清以后，许多看似“聪明”的功能，反倒不必要了。

### 三、请另一个 AI 来挑刺

日报平台上线之前，我请 AI 以只读的身份做了一次独立的代码审查。它挑出了两处足以拦住上线的问题：离线草稿恢复之后，可能在用户点头之前就把本机的数据提交出去；冲突对话框一点“取消”，竟会默认采用“我的版本”。

这两处毛病，在演示里一丝也看不出来。七项问题逐一修完，又做了一轮复审，再走了一遍验收。

我由此记住一件事：**好看，不等于可靠。**做出来只是一半，另一半是证明它站得住。

### 四、小步慢走，每一步都能回头

视频收藏工具从 0.13 一路改到 0.16.10，每个版本只做几件事，每一次都留下更新记录。撤销最多能退回 20 步，每一次整理都可以反悔。

小步走的好处在于：哪一步踩空了，总知道该退回哪里。

### 最后，也是最大的感想

想让 AI 帮你把一件事做成，得先把整个项目的流程管理学一遍：需求怎么拆，边界怎么定，怎样验收，如何迭代——各个方向，都要懂一些。

不然就像无头苍蝇，东撞一头，西撞一头。把 AI 当成许愿池，往里扔一句“帮我做个……”，是绝对行不通的；换回来的，只会是大量的重复劳动与返工。

回头看前面那四件事——立规矩、划边界、请人挑刺、小步慢走——说到底，都是项目管理。AI 能替我写代码，却替不了我把一件事想清楚。

这件事，大概比会写代码更难，也更有用。

<!-- en -->

## Building Tools with AI: Four Things I Learned

I didn't study computer science, and I wouldn't dare say I "can code". Over the past year I've raised a few small tools of my own: a duty-log platform, a deficiency-tracking ledger and a local video launcher. Most of their code, line by line, came from AI.

Yet each of them is used in real, ordinary days. Looking back, almost everything I actually did had little to do with writing code.

### 1. Set the rules down first

On the duty-log platform, what took the most care wasn't the interface but rules that look almost too small to matter:

- **Blank is not zero.** Empty stays empty; the chart breaks there, and the stats count it as "not filled".
- **A duty day begins with the day shift.** Midnight to 8 a.m. still belongs to the previous day's night shift.
- **If a definition isn't settled, record but don't infer.** I kept a list of open questions; in those places the system only writes down what it's given, and marks it "to confirm".

AI is good at translating rules into code, but it won't decide the rules for you. Leave them vague, and it will confidently write the wrong version.

### 2. Draw the boundaries: what must never happen

For every tool, I first wrote down what it must not do:

- Removing a video from the collection **never touches the file itself**. If the library can't be read, the app would rather fall back to read-only and restore from backup than overwrite anything with empty data.
- In the deficiency ledger, AI may only assist from the side, read-only. It **can't take it upon itself to edit, review or close items**.
- Past duty logs are read-only by default. Changing one needs authorisation and a stated reason, and leaves an audit trail.

Once the boundaries were drawn, many "clever" features turned out to be unnecessary.

### 3. Ask another AI to find fault

Before the duty-log platform went live, I asked AI to run an independent, read-only code review. It caught two problems serious enough to block the launch: after an offline draft was restored, local data could be submitted before the user agreed; and pressing "cancel" on the conflict dialog quietly chose "my version".

Neither flaw showed up in any demo. After all seven findings were fixed one by one, there was a second review, then an acceptance run.

What I took from it: **looking good is not the same as being reliable.** Building it is only half the work; the other half is proving it holds.

### 4. Small steps, each one reversible

The video launcher went from 0.13 all the way to 0.16.10. Each version did only a few things, and each left a changelog entry behind. Undo reaches back up to 20 steps, so every bit of tidying can be taken back.

The gift of small steps: whenever one misses its footing, you always know where to step back to.

### Finally, and above all

If you want AI to help you get something built, you first have to learn how to manage the whole project: how to break down requirements, where to draw boundaries, how to verify, how to iterate. You need to know a little about every direction.

Otherwise you're a fly without a head, bumping into one wall and then another. Treating AI as a wishing well, tossing in "make me a..." and hoping, simply does not work; what comes back is endless repetition and rework.

Looking back, the four lessons above (setting rules, drawing boundaries, inviting critique, taking small steps) all come down to project management. AI can write the code for me, but it can't think the thing through for me.

That is probably harder than writing code, and more useful.
