import { createHTTPServer } from "@trpc/server/adapters/standalone"
import { publicProcedure, router } from "./trpc.js"
import { z } from "zod"
import { mergeRouters } from "@trpc/server/unstable-core-do-not-import"


const userRouter = router({
    signUp: publicProcedure
        .input(z.object({
            email: z.string(),
            password: z.string()
        }))
        .mutation(async (opts) => {
            // context
            const username = opts.ctx.username;
            console.log(username)
            let { email, password } = opts.input;
            let token = "123123";
            return {
                token: token
            }
        })
})

const createRouter = router({
    createTodo: publicProcedure
        .input(z.object({
            title: z.string(),
            description: z.string(),
            done: z.boolean().optional()
        }))
        .output(z.object({
            message: z.string(),
            id: z.number()
        }))
        .mutation(async (opts) => {
            const username = opts.ctx.username;
            console.log(username)
            const { title, description } = opts.input
            // Do db stuff here
            let value = 1
            return {
                id: 1,
                message: `Todo has been created and the description is ${description} for ${title}`
            }
        }),
})

const appRouter = mergeRouters(userRouter, createRouter);



const server = createHTTPServer({
    router: appRouter,
    createContext(opts) {
        let authHeader = opts.req.headers["authorization"];
        console.log(authHeader)
        return {
            username: "Manoj456"
        }
    }
})

server.listen(3000)

// let x="123"
// export type y=typeof x;

export type AppRouter = typeof appRouter;