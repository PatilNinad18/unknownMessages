import { z } from "zod";

export const AcceptMessageSchema = z.object({
    acceptmMessages : z.boolean()
})