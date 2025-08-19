This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


<!-- Learning NextJS for Freelancing -->
NextJS is edge time running framework,means things dont run all time, it's load like a gta game the things which are requires

import mongoose, {Schema, Document} from "mongoose";

# Message Schema
export interface Message extends Document{
    content : String,
    createdAt : Date
}

const MessageSchema : Schema<Message> = new Schema({  #yeh typescript ke wajah se kar rahe hai, jab custom schema likhto ho tab konsa Schema use karte hai <> woh is bracket ke ander dete hai
    content : {
        type : String, $mongoose mai string aise small mai dete hai, aur typescript use karre toh String aise dete hai
        required : true
    }
})

# User Schema

const UserSchema : Schema<User> = new Schema({
    username : {
        type : String,
        required : [true, "Username is required"], $agar true nahi hai toh username daalo aisa message karega
        trim : true,
        unique : [true, "Username should be unique"]
    },
})

# ZOD 
Zod is a TypeScript-first schema validation library.
Used to define and validate the shape of data.
Very popular in React, Next.js, Express.js, and API validation.

isse hum schema ko define aur validate kar sakte hai harr page keliye, pura project ka schema toh mongoDB se hi hoga lekin project ke subparts ka schema jaise signIn, signUp pages ka zod pe bhi hoga