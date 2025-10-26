rpc = remote procedure call

query=to get the data like get request
mutation = to create delete or update that data  just like post post in express
router=similar to Express.Router or collectioon of Procedure

const appRouter=router({
    todoCreate:publicProcedure
    .input(z.object({
        name:z.string(),
        password:z.string()
    }))
    .query(async(opts)=>{
        const {name,password}=opts.input
        return {
            id:1,
            name,
            password
        }
    })
})

npm i @trpc/server @trpc/client to install trpc

What is context in TRPC?