# Sports Digest Agents (n8n + Ollama)

A team of AI agents in n8n that reads sports RSS feeds, writes a short
digest, fact-checks it, and sends it to Telegram.

## How it works
Schedule Trigger → RSS feeds → Merge → Sort → Limit → Aggregate
→ Analyst agent (picks 5 stories) → Writer agent (writes the digest)
→ Code check (links and numbers must exist in the source data)
→ Reviewer agent (fact-check) → If
→ Telegram (approved) or a rejection notice (failed checks)

## Safety checks
- Every link in the digest must exist in the RSS data.
- Every number in the digest must appear in the source text.
- The Reviewer must reply APPROVED.
If any check fails, nothing is published and a rejection message is sent.

## Requirements
- n8n (self-hosted; tested without Docker via `npx n8n`)
- Ollama with `llama3.2:3b` (or any chat model you prefer)
- A Telegram bot token (from @BotFather) and your chat ID

## Setup
1. Import `workflow/sports-digest.json` in n8n.
2. Create your own credentials (Telegram, Ollama) and select them in the nodes.
3. Replace `YOUR_TELEGRAM_CHAT_ID` in both Telegram nodes.
4. Edit the RSS Read nodes to use feeds you like.
5. Click "Execute workflow", then activate it.

## Repository contents
- `workflow/` exported n8n workflow (no credentials)
- `prompts/` system messages for each agent
- `code/` the validation script used in the Code node

## Notes
- A small 3B model can make mistakes, so read the digests. A stronger
  model for the Analyst and Reviewer improves quality.
- Runs on 8 GB RAM, but close other heavy apps first.
- No secrets are stored in this repository.

## Images
<img width="1837" height="1057" alt="Screenshot 1" src="https://github.com/user-attachments/assets/c91cab5c-a59d-4f0f-a056-279478750e88" />
<img width="1778" height="735" alt="Screenshot 2" src="https://github.com/user-attachments/assets/16da9fd0-6bf7-4ddb-bda1-c8016bbe5995" />
