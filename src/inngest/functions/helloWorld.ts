import { inngest } from "..";

export const helloWorld = inngest.createFunction(
  { id: "hello-world" },
  { event: "test/hello.world" },
  async ({ event, step }) => {    
    return { message: `Hello ${event.data.email}!` };
  }
);