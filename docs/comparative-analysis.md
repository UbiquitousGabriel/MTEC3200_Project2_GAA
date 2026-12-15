# Comparative Analysis

Products people already use when they need a small favor from someone nearby, or want to offer one. Format from the Class 9 template.

> **To finish from your interviews:** the "How it does not fit participants" column must come from what participants said, so it has placeholders. Use participant codes (P1, P2 …). If participants named a product not listed here, add it: the class asks for at least one product your participants mentioned.

| Product | What it does well | How it does not fit participants | Worth borrowing |
| --- | --- | --- | --- |
| Neighborhood group chats (WhatsApp, GroupMe, building chats, mutual-aid groups) | Everyone already has the app. Replies are fast, and people in the chat know each other a little | [From interviews, e.g. requests get buried under other messages; you have to already be in the group — P_] | Quick replies, and one place to talk once you’ve matched |
| Nextdoor | A feed limited to your neighborhood. Neighbors verify their address, so you know posts come from nearby | [From interviews, e.g. a favor competes with news, sales and complaints — P_] | Keeping everything local, and showing the general area instead of an exact address |
| TaskRabbit | Clear task cards (what, when, where), vetted taskers, and scheduling built in | [From interviews, e.g. it’s for hiring and paying someone, not neighbors helping for free — P_] | The task card: category, when, general area, and who is helping |

## System diagram: asking for help in a neighborhood group chat

How one of these products handles the action we care about: a neighbor posts “Can anyone help me carry groceries up today?” in a group chat.

```mermaid
flowchart LR
  I["Input<br/>A neighbor types a request<br/>and taps Send"] --> L["Logic<br/>The chat app sends it<br/>to every member of the group"]
  L --> D["Data<br/>The message is saved in the<br/>group's history, under newer messages"]
  D --> O["Output<br/>Members see it in the chat list,<br/>if they haven't muted the group"]
  L --> E["External services<br/>Push notifications<br/>(Apple / Google)"]
  E --> O
```

**What this shows:** the request is stored as one message among many. Nothing tracks whether anyone said yes, who is helping, or when it’s done, so a request can sit unanswered once newer messages push it up and out of view. HereToHelp stores each request as its own record with a status (open → matched → done) and a helper (`DATABASE-SCHEMA.md`).
