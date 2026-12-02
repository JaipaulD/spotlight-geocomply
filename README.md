# G'intern Spotlight: candidate review concept

A recruiter workspace for GeoComply's G'intern video assessment: review a candidate's strongest answer first, see why it was picked, and compare it with how other applicants answered the same question.

**Live demo:** https://spotlight-geocomply.lovable.app

> **1st place** in the GeoComply × UBC Product Management Club product case competition. The team interviewed GeoComply, then built a working prototype, slide deck, video and presentation in under 24 hours, judged by product leaders from SAP, Amazon, Workday and GeoComply.
>
> Concept prototype, not an official GeoComply product. All candidates, answers and videos are fictional demo data.

## The problem

Reviewing a video assessment means watching every answer from every applicant to find the signal. Spotlight is designed to put the strongest evidence first, so reviewers spend their time judging candidates instead of searching through videos.

## The solution

- **SpotPick:** each candidate's strongest answer is selected from their transcript and shown first, with a plain-language reason tied to evidence in the answer and to the qualities GeoComply looks for.
- **Candidate's Pick:** applicants choose the one answer that best represents them, so the recruiter sees both the candidate's view and the SpotPick.
- **Common response themes:** a bar chart of how the cohort answered the same question, so a single answer can be judged against its peers instead of in isolation.
- **Quick Compare:** a read-only side-by-side of candidates on the same question.
- **Everything else in one place:** ratings, pipeline stage, tags, notes, integrity signals (tab switches, fullscreen exits) and the cover letter, without leaving the review screen.

## Try it

- `/` or `/spotlight`: the recruiter dashboard with 40 demo candidates. Open any candidate to see their SpotPick, transcript, themes and evaluation panel.
- `/spotlight/pick`: the applicant side, where a candidate replays their four answers and chooses their Candidate's Pick.

The interface is available in English, Vietnamese and Polish.

## Built with

React, TypeScript, TanStack Start, Tailwind CSS and Vite, with Vitest tests for the selection logic, dashboard filters and review workflow. Prototyped with Lovable.

## Run locally

```bash
npm install
npm run dev
npm test
```
