# Comparative Analysis

Products people already use when they need a small favor from someone nearby, or want to offer one. Format from the Class 9 template.

The “doesn't fit” column comes from interviews P1–P4 (Dec 15, 2026).

| Product | What it does well | How it does not fit participants | Worth borrowing |
| --- | --- | --- | --- |
| Texting a neighbor, and neighborhood group chats (P2 texted a neighbor) | Everyone already has the app. Replies are fast, and people in the chat know each other a little | Only works if you already have their number; you can't tell if they're free: “it took a little while to receive a reply, which left me waiting in suspense” — P2. P3 and P4 have never used an app or group chat for help | Quick replies, and one place to talk once you’ve matched |
| Nextdoor | A feed limited to your neighborhood. Neighbors verify their address, so you know posts come from nearby | Not used by any participant. Trust comes from “having seen someone around beforehand” (P2), which a general feed doesn't build | Keeping everything local, and showing the general area instead of an exact address |
| TaskRabbit | Clear task cards (what, when, where), vetted taskers, and scheduling built in | Not used by any participant. Participants help for free and dislike feeling like they rely on people (P3); paying a stranger doesn't fit the small favors they described | The task card: category, when, general area, and who is helping |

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
