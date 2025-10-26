import { createTRPCClient, httpBatchLink } from '@trpc/client';
import type { AppRouter } from '../server/index.js';
//     👆 **type-only** import
 
// Pass AppRouter as generic here. 👇 This lets the `trpc` object know
// what procedures are available on the server and their input/output types.
const trpc = createTRPCClient<AppRouter>({
  links: [
    httpBatchLink({
      url: 'http://localhost:3000',
      async headers(){
        return{
          authorization:"Bearer 123"
        }
      }
    }),
  ],
});

async function main() {
  const response = await trpc.createTodo.mutate({
      title:"Health",
      description:"go to gym",
  })
  console.log(response)

  const response1=await trpc.signUp.mutate({
    email:"Manoj@gmail.com",
    password:"123132"
  })
  console.log(response1)
}

main()

