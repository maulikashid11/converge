🧠 FIRST: WHAT ARE YOU ACTUALLY BUILDING?

Imagine one website where:

People write stories (like Medium)

People ask questions (like Quora)

People share short thoughts & vote (like Reddit)

All in one clean place, without spam.

That’s it. Nothing fancy yet.

🧍 USER = A HUMAN

Every feature starts with what a human does.

Let’s follow ONE user from start to end.

🟢 STEP 1: USER OPENS YOUR WEBSITE
What the user sees

A simple homepage

Buttons:

“Read”

“Login / Sign up”

What happens in code

Next.js shows /

No backend call yet

🟢 STEP 2: USER CREATES ACCOUNT
What user does

Clicks Sign up

Uses Google or email

Picks a username

Picks some topics they like (example: coding, startup, health)

Why this matters

Now you know:

Who they are

What they like

What happens in backend

You create one document in MongoDB:

User = {
  name: "Alex",
  username: "alex123",
  interests: ["coding", "startup"],
  score: 0
}


That’s it. No magic.

🟢 STEP 3: USER SEES HOME PAGE (FEED)
What is a feed?

A feed is just a list of posts.

What user sees

A list of things:

A story

A question

A short thought

Example:

• How I learned JavaScript
• How to start freelancing?
• React is overrated (opinion)

What happens in backend

Your server:

Gets all posts from database

Sorts them by votes + time

Sends them to frontend

🟢 STEP 4: USER READS A STORY (MEDIUM PART)
What user does

Clicks a story

Reads text

Scrolls

Extra nice things

Clean reading page

No distractions

Backend logic

You store:

How many people opened it

How much they scrolled (optional later)

Post = {
  title,
  content,
  authorId,
  votes: 10
}

🟢 STEP 5: USER WRITES A STORY
What user does

Clicks Write

Types text

Clicks Publish

What happens in code

Frontend sends text to backend

Backend saves it as a Post

It appears in feed

That’s it.

🟢 STEP 6: USER ASKS A QUESTION (QUORA PART)
What user does

Clicks Ask Question

Types:

“How do I learn MERN?”

Clicks Submit

What happens in backend

You save:

Question = {
  title: "How do I learn MERN?",
  authorId,
  answers: []
}


Now others can answer.

🟢 STEP 7: SOMEONE ANSWERS
What another user does

Opens question

Types answer

Clicks submit

Backend

You save:

Answer = {
  questionId,
  content,
  votes: 0
}

🟢 STEP 8: BEST ANSWER (IMPORTANT)
What question owner does

Reads answers

Clicks “Best Answer” on one

Why?

This helps others learn faster.

Backend

You store:

Question.acceptedAnswerId = answerId

🟢 STEP 9: SHORT OPINION (REDDIT PART)
What user does

Clicks Post Opinion

Writes short text:

“Next.js is confusing”

Clicks post

Backend

Same as post, but shorter.

🟢 STEP 10: VOTING (LIKE / DISLIKE)
What user does

Clicks 👍 or 👎

Why voting?

Good content goes up, bad goes down.

Backend

You:

Save user vote

Increase or decrease score

🟢 STEP 11: COMMENTS (DISCUSSION)
What user does

Writes comment under post or answer

Backend
Comment = {
  text,
  authorId,
  contentId
}

🟢 STEP 12: USER GETS BETTER SCORE (UNIQUE PART)
What is score?

It’s like “you help people = you earn points”

You increase score when:

Their post gets likes

Their answer is selected as best

This:

Reduces spam

Makes people behave better

🟢 STEP 13: STOP SPAM (VERY IMPORTANT)
New users:

Can post only 1 time per day

Old good users:

Unlimited posting

This is just if/else in backend.

🧱 HOW YOU BUILD THIS (VERY SIMPLE ORDER)
Day 1–3

Login

User table

Day 4–7

Create post

Show post list

Day 8–10

Questions + answers

Day 11–13

Voting

Comments

Day 14

Score system

❤️ IMPORTANT TRUTH

You don’t need to fully understand Medium, Quora, Reddit.

You only need to understand people:

They read

They write

They ask

They react

Everything else is just:

Save data

Show data

Update numbers