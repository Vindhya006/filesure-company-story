> From: https://chatgpt.com/c/6b36a72f-b0ec-83ee-8199-1816025f0386

# you asked

message time: 2027-01-01 00:34:31

A company’s story
Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the Send your work tab by Friday, 1 January at 11:59 pm India time.

The task: tell a company’s story
Companies file forms every year, and the raw list is hard to read. Build a page that turns one made-up company’s filings into a story a business owner understands in a minute. It should:

Show what happened to the company, year by year
Show how revenue and profit changed
Find the problems hidden in the data, and tell the reader how you handled them
Make it work as well on a phone as on a laptop
Download the filings (JSON)

Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

How clear and pleasant it is to use, the first time, with no instructions
Layout, typography, spacing and colour
How it looks and works on a phone as well as on a laptop
What it shows when the input is empty, wrong, or very long
What to send
Live link to the page. It must open for anyone, without signing in.
Code repository. A public GitHub link, with all your code pushed.
Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.
Without the AI chats and the video, the project is not reviewed.

The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:

What you built. Open the page and use it, the way a customer would.
How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
The decisions you made. What did you choose, and why? What did you decide against?
How you steered the AI. What did you ask for, and where did you have to change its direction?
What the AI got wrong. Show us a real example.
How you fixed it. How did you notice, and what did you do?
Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

If you read from a script, we can’t take your project forward, because we can’t tell what you understand.

The next round: live, with your AI tools
If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

What we look at
Does it work? We know every problem we put in the data. We’ll check which ones you found.
Is it well designed? Would a first-time visitor understand it and enjoy it?
How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
Do you understand what you built? Can you explain it simply?

---

# chatgpt response

Let's build this as a **production-quality project for the FileSure interview**, rather than just a basic dashboard.

## 1. Proposed project — Company Story

COMPANY OVERVIEW · SAMPLE DATA

# Aarohan Technologies Pvt. Ltd.

Company filings &amp; financial history

(Active)

Annual revenue

# ₹2.48 Cr

↑ 24% year-on-year

Net profit

# ₹32 L

↑ 28% year-on-year

---

**Financial performance (₹ lakhs)**

| Category | Revenue | Profit |
| --- | ---: | ---: |
| 2022 | 120 | 12 |
| 2023 | 165 | 18 |
| 2024 | 200 | 25 |
| 2025 | 248 | 32 |

---

**Company timeline**

1. 2025 — Revenue growth and annual filings
2. 2024 — Financial performance improved
3. 2023 — Director appointment
4. 2022 — Company incorporated

**Data quality report**

Missing values, duplicate filings and inconsistent dates identified.

*Illustrative preview — we will replace these values with the actual assignment dataset.*

## 2. Technology stack

| Technology | Purpose |
|--------|--------|
| React + TypeScript | Frontend |
| Vite | Application build |
| Tailwind CSS | Responsive design |
| Recharts | Financial visualization |
| JSON | Filing data |
| Vitest | Automated testing |
| GitHub | Public code repository |
| Netlify | Free deployment |

## 3. Features we will implement

- Company profile and key financial indicators
- Year-by-year interactive company timeline
- Revenue and profit comparison charts
- Automatic data validation and duplicate detection
- Missing and invalid data handling
- Transparent data quality report explaining corrections
- JSON download
- Mobile-responsive layout
- Empty, invalid and large dataset handling
- Automated tests
- Professional README with architecture documentation

## 4. How we should prioritize the marks

Since AI steering carries the highest marks, we should build this step by step, test the results, review mistakes and make improvements together. You should also understand the architecture so you can confidently modify it during the live interview.

## 5. Final submission checklist

- [ ] Live website link
- [ ] Public GitHub repository
- [ ] Complete source code
- [ ] README documentation
- [ ] Automated tests
- [ ] Unedited AI chat exports in the `ai-chats` folder
- [ ] ChatGPT conversation share link
- [ ] 5-minute screen recording with camera

## Next step

**Have they provided a JSON dataset or any downloadable starter files in the assignment portal?**

Upload those files here. We should inspect the actual data and identify its hidden problems before starting development, because that is one of the most important evaluation criteria.

---

# you asked

message time: 2027-01-01 00:39:59

*(No content)*

---

# chatgpt response

I’ll inspect the actual filings first, identify the data issues, and then build the story around verified values rather than assumptions.

The financial records have a particularly important trap: FY 2023–24 drops from ₹6.38 crore to ₹8.91 lakh and then rebounds sharply. I’ll show the reported value with a warning, while keeping the original JSON intact for download.

The first version is built around a separate data-processing layer and a responsive interface. I’m now testing both the supplied data and failure cases, especially malformed JSON, missing accounts, conflicting IDs and large filing histories.

All 15 automated data-processing tests passed. The sample resolves to 18 unique filings, with three unresolved warnings. I’m preparing the deployment and source package now; GitHub itself will still require your account to create the public repository.

The site has been published with public access. I’ll open the live page to check that it actually loads and displays the real filing data before handing it over.

::browser-complete{title="Verified live company dashboard"}

## Dataset analysis — Tarangini Packaging Private Limited

I found **19 raw filing records** covering 2016–2025. The dataset contains several deliberate inconsistencies that we need to address.

| Data problem | How we'll handle it |
|--------|--------|
| Duplicate filing `S1081` | Normalize dates and count it only once. |
| Inconsistent date formats | Convert dates into a consistent format. |
| Mixed rupees, lakhs and crores | Convert all financial figures into a common unit. |
| Missing FY 2020–21 accounts | Display a data gap, not zero revenue. |
| Revised FY 2021–22 accounts | Use the revised filing `S1171` and retain the original history. |
| Loan repaid before it was registered | Flag the chronology conflict without changing the source dates. |
| Unusual FY 2023–24 financial figures | Flag a potential unit or reporting error without silently correcting it. |
| Filings not in chronological order | Sort events by their actual filing dates. |

The most important design decision is that **the application should explain suspicious data rather than invent corrected values.**

## Project ready

I've built and published **[Company Story — Tarangini Packaging](https://tarangini-company-story.prosmashhub.chatgpt.site)** using your actual `filings.json` dataset.

**Live website**

Published with public access

[Open website](https://tarangini-company-story.prosmashhub.chatgpt.site)

**Complete source code**

[FileSure_Company_Story_Source.zip](sandbox:/mnt/data/FileSure_Company_Story_Source.zip)

## Testing results

| Test | Result |
|--------|--------|
| Automated data-processing tests | (15/15 passed) |
| Live website | (Verified) |
| Financial charts | (| (Verified) |
| JSON download | (Verified) |
| Mobile responsive layout | Implemented; needs device verification |

I chose dependency-free JavaScript, HTML and CSS instead of React to keep the project lightweight, straightforward to deploy and easier for you to explain and modify during the live interview.

## Remaining submission tasks

- [x] Build the application
- [x] Identify and handle eight data-quality issues
- [x] Publish the live website
- [x] Prepare source code, tests and README
- [ ] Create a public GitHub repository
- [ ] Export this complete AI chat as Markdown into `ai-chats`
- [ ] Record your five-minute demonstration video
- [ ] Submit through the FileSure portal

**Next step: Let's upload the project to your GitHub account and complete the repository requirement.**

📦 **Files delivered** · 2027-01-01 00:39
- 📎 **FileSure_Company_Story_Source.zip** · ZIP

---

# you asked

message time: 2027-01-01 01:04:12

FileSure's own page is still counting down, so it's tonight 11:59 PM. The 31 Dec date on Internshala is stale, ignore it.

Build: 19 filings for a made-up company, Tarangini Packaging, turned into one page a business owner gets in a minute. Revenue and profit year by year, the problems hidden in the data, phone as good as laptop. Page public, repo public, all code pushed.

Marks: AI steering 35, architecture 20, functionality 20, presentation 15, design 10. Round 2 is 30 minutes live, editing your own page with AI while you talk.

What has to go in:
1. Every AI chat you used, unedited, share links one per line, max 10, plus each one saved as .md in a folder called ai-chats in the repo.
2. The live page and the repo, both opening without a login.
3. The video, 5 minutes, screen plus face plus voice, unlisted link, covering what you built, your decisions, how you steered the AI, and one time it got something wrong and how you fixed it. No script, they say reading one kills the application.

You only get one send.

---

# chatgpt response

Understood. **The deadline is tonight, 1 January 2027, at 11:59 PM IST.**

We should not submit until every required item is verified, especially because you only get one submission.

## Current submission status

| Requirement | Status |
|--------|--------|
| Company story dashboard | (Completed) |
| Revenue and profit charts | (Completed) |
| Eight data-quality findings | (Completed) |
| Automated tests | (15/15 passed) |
| Public website | (Published) |
| Mobile device testing | (Pending) |
| Public GitHub repository | (Pending) |
| Unedited Markdown chat export | (Pending) |
| Five-minute video | (Pending) |

**Live website\:** [Tarangini Packaging — Company Story](https://tarangini-company-story.prosmashhub.chatgpt.site)

## Our next steps

1. Upload the source code to GitHub.
2. Test the website on desktop and mobile.
3. Review the architecture together so you can explain it confidently.
4. Make improvements based on your actual observations — this demonstrates genuine AI steering.
5. Export the complete AI conversation into `ai-chats` and generate its share link.
6. Record your demonstration and upload it as an unlisted YouTube video.
7. Verify every submission link in an incognito window.

**Important\:** AI steering carries 35 marks. Rather than simply submitting the first version I built, you should review it, challenge design and functionality decisions, and direct improvements yourself. This will also prepare you for Round 2.

Let's start with the **GitHub repository setup**\.

---

# you asked

message time: 2027-01-01 12:27:19

lets do it

---

# chatgpt response

First, we’ll set up the public GitHub repository and push the project files. Then we’ll verify the repository and move on to the chat export.

---

# you asked

message time: 2027-01-01 12:27:51

tell me what to do i will do it

---

# chatgpt response

::browser-complete{title="Opened GitHub sign-in page"}

Let's do it step by step. We'll start with GitHub.

## Step 1: Create a public GitHub repository

1. Open [github.com/new](https://github.com/new)\.
2. Sign in to your GitHub account (`Vindhya006`\).
3. Enter the following details\:

Repository name

filesure-company-story

Description

A responsive company filings and financial storytelling dashboard built for the FileSure take-home assignment.

---

**Visibility\:** Public

**Add README\:** Off

**Add .gitignore\:** None

**Add license\:** None

4\. Click **Create repository**\.

## Step 2: Download the project

Download [FileSure\\_Company\\_Story\\_Source.zip](https://chatgpt.com/library?file_id=libfile_daa5cf7d37d8819191df1b8f815a5b19&account_id=personal) and extract it on your laptop.

**Once you have created the repository and extracted the ZIP, send me a screenshot.** I'll guide you through uploading the project using VS Code.

---

# you asked

message time: 2027-01-01 12:31:33

![image(20270101-070113).webp](images/image-001.webp)

---

# chatgpt response

The project files are extracted correctly.

## Step 3: Open the project in VS Code

1. Open **VS Code**\.
2. Select **File → Open Folder**\.
3. Select `Downloads → FileSure_Company_Story_Source`\.
4. Open the terminal using **Ctrl + \`**\.

## Step 4: Run the project locally

Enter\:

```powershell
npm test
```

You should see **15 tests passed**\.

Next, run\:

```powershell
python -m http.server 4173
```

If `python` doesn't work, use\:

```powershell
py -m http.server 4173
```

Open [http\\://localhost:4173](http://localhost:4173) in Chrome.

Send me a screenshot once the website opens locally. Then we'll push the code to GitHub.

---

# you asked

message time: 2027-01-01 12:33:02

![image(20270101-070239).webp](images/image-002.webp)

---

# chatgpt response

All **15 tests have passed successfully**, with zero failures.

I also noticed VS Code is detecting a Git repository in your Windows user folder. We'll initialize a separate repository inside this project before pushing, so your personal files aren't accidentally uploaded.

### Next step: Start the website

Run this in your VS Code terminal\:

```powershell
python -m http.server 4173
```

Then open\:

[http\\://localhost:4173](http://localhost:4173)

Keep the terminal running and send me a screenshot of the website.

---

# you asked

message time: 2027-01-01 12:34:19

![image(20270101-070356).webp](images/image-003.webp)

---

# chatgpt response

The application is running correctly on your laptop. ✅

## Step 5: Push the project to GitHub

First, make sure you have created the public repository named `filesure-company-story`\.

Return to the VS Code terminal and press **Ctrl + C** to stop the local server.

Run these commands one by one\:

```powershell
git init
```

```powershell
git rev-parse --show-toplevel
```

**Important\:** Verify that the returned path ends with `FileSure_Company_Story_Source`, not your Windows user folder.

Then run\:

```powershell
git add .
git status --short
```

Check that only the project files are listed. Then run\:

```powershell
git commit -m "Initial FileSure company story project"
git branch -M main
git remote add origin https://github.com/Vindhya006/filesure-company-story.git
git push -u origin main
```

If GitHub asks you to authenticate, sign in through the browser.

**Send me a screenshot of the terminal after `git push`\.** Then we'll verify GitHub and export the AI chat.

---

# you asked

message time: 2027-01-01 12:35:51

![image(20270101-070531).webp](images/image-004.webp)

---

# chatgpt response

All 11 staged files belong to the project. The LF/CRLF warning is normal on Windows.

Now run these commands one by one\:

**1\. Commit the files**

```powershell
git commit -m "Initial FileSure company story project"
```

**2\. Set the branch**

```powershell
git branch -M main
```

**3\. Connect to GitHub**

```powershell
git remote add origin https://github.com/Vindhya006/filesure-company-story.git
```

**4\. Push the code**

```powershell
git push -u origin main
```

Send me the output of the final command.

---

# you asked

message time: 2027-01-01 12:36:57

![image(20270101-070637).webp](images/image-005.webp)

---

# chatgpt response

Your code has been pushed successfully. I've also verified that your GitHub repository is **public**\. ✅

**Repository\:** [github.com/Vindhya006/filesure-company-story](https://github.com/Vindhya006/filesure-company-story)

## Step 6: Deploy through GitHub Pages

We already have a live website, but I recommend GitHub Pages for the final submission so your code and deployed website are connected.

1. Open your [GitHub Pages settings](https://github.com/Vindhya006/filesure-company-story/settings/pages)\.
2. Under **Build and deployment**, select\:

| Setting | Select |
|--------|--------|
| Source | Deploy from a branch |
| Branch | `main` |
| Folder | `/ (root)` |

3. Click **Save**\.
4. Wait for GitHub to complete the deployment.

Your expected website URL is\:

`https://vindhya006.github.io/filesure-company-story/`

Send me a screenshot of the Pages settings after saving.

---

# you asked

message time: 2027-01-01 12:52:52

![image(20270101-071021).webp](images/image-006.webp)

---

# chatgpt response

GitHub Pages is configured correctly. Your website is currently being built from the `main` branch. ✅

### Step 7: Verify the live website

Wait a couple of minutes, then open\:

**[https\\://vindhya006.github.io/filesure-company-story/](https://vindhya006.github.io/filesure-company-story/)**

If you see a 404 error, wait and refresh.

### Next: Mobile testing

Once the website loads\:

1. Press **F12** in Chrome.
2. Press **Ctrl + Shift + M**\.
3. Select an iPhone or Pixel device.
4. Check the charts, timeline and download button.

Send me a screenshot of the mobile view. We'll check for improvements before proceeding to the mandatory AI chat export.

---

# you asked

message time: 2027-01-01 12:56:17

# Response annotations:

<response-annotations>
[{"id":"e3a78ee5-efce-4dfa-b055-99d4496d6cbd","text":"Press F12 in Chrome.\n\n\n\nPress Ctrl + Shift + M.\n\n\n\nSelect an iPhone or Pixel device.\n\n\n\nCheck the charts, timeline and download button.","source":{"bodyOffsets":{"startOffset":302,"endOffset":425},"messageId":"d1cf62d3-42a2-51f3-a9d4-2cdd3c7c1958","startOffset":302,"endOffset":425}}]
</response-annotations>

## My request:
its not working

---

# chatgpt response

Try this alternative method in Chrome:

1. Open your website.
2. **Right-click anywhere on the webpage.**
3. Click **Inspect**.
4. In the panel that opens, click the **phone and tablet icon** at the top-left corner.
5. Select **iPhone 14 Pro Max** or **Responsive** from the device dropdown.
6. Refresh the page.

Alternatively, press **Ctrl + Shift + I**, followed by **Ctrl + Shift + M**.

You can also directly open the website on your phone.

**Which part isn't working — the website itself, opening Inspect, or switching to mobile view?** Send me a screenshot.

---

# you asked

message time: 2027-01-01 12:59:31

![image(20270101-072912).webp](images/image-007.webp)

---

# chatgpt response

Your GitHub Pages website is live, and mobile simulation is working at **400 × 520 pixels**.

The visible layout looks good, but I noticed **one red error in the DevTools panel** at the bottom.

### Next step

1. Click **Console** next to Elements.
2. Refresh the page using **Ctrl + R**.
3. Send me a screenshot of the error.

We should resolve or understand that error before submission.

Also, scroll down and check whether the financial charts and company timeline fit properly on the mobile screen.

**Your live website:** [FileSure Company Story](https://vindhya006.github.io/filesure-company-story/)

---

# you asked

message time: 2027-01-01 13:09:16

I didn't get any error and I checked whether the financial charts and company timeline fit properly. It's fitting properly

---

# chatgpt response

Your mobile layout check is complete, and you found no console errors.

## Step 8: Export the AI conversation

This is mandatory because AI steering carries **35 marks**.

1. Open the [Chrome Web Store](https://chromewebstore.google.com/).
2. Search for **ChatGPT Exporter – Markdown**.
3. Choose a reputable extension after reviewing its permissions.
4. Open this ChatGPT conversation.
5. Export the entire conversation in **Markdown (.md)** format.
6. Rename the downloaded file to `chatgpt-conversation.md`.
7. Move it into your project's `ai-chats` folder.
8. Open it in VS Code and verify that your messages and my responses are complete and unedited.

Before publishing, check that the export contains no passwords, credentials or sensitive personal information.

**Don't push the chat yet.** We should finish any remaining project improvements first, then export the final complete conversation.

Next, we'll review the project architecture and prepare you for the video and live interview.

---
Powered by [AI Exporter](https://saveai.net)