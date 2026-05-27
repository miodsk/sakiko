import express from "express"
import {CopilotRuntime} from "@copilotkit/runtime/v2"
import {createCopilotExpressHandler} from "@copilotkit/runtime/v2/express"
import {LangGraphHttpAgent} from "@copilotkit/runtime/langgraph"
import {SQLiteAgentRunner} from "./sqlite-runner"
import path from "path"
import {fileURLToPath} from "url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const runner = new SQLiteAgentRunner(path.join(__dirname, "../data/threads.db"))

const runtime = new CopilotRuntime({
    agents: {
        sakiko: new LangGraphHttpAgent({
            url: process.env.LANGGRAPH_DEPLOYMENT_URL || "http://localhost:8000/ai",
        }),
    },
    runner,
})

const app = express()
app.use(express.json())
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*")
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
    res.header("Access-Control-Allow-Headers", "Content-Type, Authorization")
    if (req.method === "OPTIONS") return res.sendStatus(200)
    next()
})

app.get("/threads", (req, res) => {
    const threads = runner.listThreads()
    res.json({threads: threads.map((t) => t.id)})
})

app.delete("/threads/:threadId", (req, res) => {
    runner.deleteThread(req.params.threadId)
    res.json({deleted: req.params.threadId})
})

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
