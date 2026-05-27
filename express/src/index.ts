import express from "express"
import {CopilotRuntime, InMemoryAgentRunner} from "@copilotkit/runtime/v2"
import {createCopilotExpressHandler} from "@copilotkit/runtime/v2/express"
import {LangGraphHttpAgent} from "@copilotkit/runtime/langgraph"

const runtime = new CopilotRuntime({
    agents: {
        sakiko: new LangGraphHttpAgent({
            url: process.env.LANGGRAPH_DEPLOYMENT_URL || "http://localhost:8000/ai",
        }),
    },
    runner: new InMemoryAgentRunner(),
})

const app = express()
app.use(express.json())
app.use(
    createCopilotExpressHandler({
        runtime,
        basePath: "/api/copilotkit",
        cors: true,
    }),
)

const port = Number(process.env.PORT ?? 4002)
app.listen(port, () => {
    console.log(`CopilotKit runtime ready`)
})
