import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

serve(async (req) => {
  const { question } = await req.json()

  const data = {
    answer: `This is a placeholder response to your question: "${question}"`
  }

  return new Response(
    JSON.stringify(data),
    { headers: { "Content-Type": "application/json" } },
  )
})
