# Models

<!--
Which tier each role uses. Shared by everyone who works on the project.
Relevo speaks in tiers, never in model names, so this file does not go stale when better models ship.
-->

| Role | Tier |
|---|---|
| planner | strong |
| implementer | mid |
| reviewer | strong |

- **strong**: the most capable model you have. It plans, defines and reviews.
- **mid**: a capable, cheaper model. It implements, which is where most of the work is spent.

Which concrete model each tier means for you depends on your tools and your subscription. That mapping is personal: it lives in `.relevo/local.md`, on your machine, out of version control. `/rv-pickup` asks for it when the project starts, and asks anyone who opens the project without one.

Every `/rv-pickup` checks the model before it reads anything else. When the harness tells the agent which model it is, the agent compares it with the one the step expects and says so at once if they differ. When the harness does not, the agent says it cannot tell and you check it. Either way it is a warning, not a lock: you can always go on.
