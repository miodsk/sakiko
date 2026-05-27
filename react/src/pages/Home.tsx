import {CopilotSidebar, useFrontendTool} from "@copilotkit/react-core/v2";
import {z} from "zod";
import {useRef, useEffect} from "react";
import {Live2DModel} from "untitled-pixi-live2d-engine/cubism-legacy";
import Live2DViewer from "../components/live2D/Live2DViewer";
import Live2DControls from "../components/live2D/Live2DControls";
import {useUserStore} from "../store/userStore";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";
import {Button} from "@/components/ui/button";
import {Trash2} from "lucide-react";

export default function Home() {
    const modelRef = useRef<Live2DModel | null>(null);
    const {threadId, threads, setThreadId, fetchThreads, deleteThread} = useUserStore();

    useEffect(() => {
        fetchThreads();
    }, []);
    useFrontendTool({
        name: "playMotion",
        description: "播放live2D人物动作",
        parameters: z.object({
            motion: z.string().describe(import.meta.env.VITE_MOTION_OPTIONS),
        }),
        handler: async ({motion}) => {
            modelRef.current?.motion?.(motion);
            return `已播放动作: ${motion}`;
        },
    });

    useFrontendTool({
        name: "speak",
        description: "让live2D人物说话（语音合成+口型同步）",
        parameters: z.object({
            text: z.string().describe("要合成并朗读的文本内容"),
            // voice: z.string().optional().describe("音色ID，不填则使用默认音色"),
            // emotion: z.string().optional().describe("情感指令，如：高兴、悲伤、生气等"),
        }),
        handler: async ({text}) => {
            const apiKey = import.meta.env.VITE_DASHSCOPE_API_KEY;
            const defaultVoice = import.meta.env.VITE_SAKIKO_VOICEID;

            const res = await fetch("https://dashscope.aliyuncs.com/api/v1/services/audio/tts/SpeechSynthesizer", {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${apiKey}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    model: "cosyvoice-v3.5-plus",
                    input: {
                        text, voice: defaultVoice, format: "wav",
                        sample_rate: 24000,
                    },
                }),
            });

            const data = await res.json();
            if (data.output?.audio?.url) {
                modelRef.current?.speak?.(data.output.audio.url);
                return `正在朗读: ${text}`;
            }
            return `语音合成失败: ${data.message || "未知错误"}`;
        },
    });
    return (
        <>
            <div className="w-full relative" style={{height: "calc(100vh - 88px)"}}>
                <Live2DViewer
                    modelPath="mask/model.json"
                    onModelReady={(m) => (modelRef.current = m)}
                />
                <Live2DControls modelRef={modelRef}/>
            </div>
            <div className="fixed top-2 right-80 z-50 flex items-center gap-2">
                <Select
                    value={threadId || "__new__"}
                    onValueChange={(v) => setThreadId(v === "__new__" ? null : v)}
                >
                    <SelectTrigger className="w-48 h-8 text-xs bg-white/90 shadow-md">
                        <SelectValue placeholder="新建对话"/>
                    </SelectTrigger>
                    <SelectContent position="popper">
                        <SelectItem value="__new__">新建对话</SelectItem>
                        {threads.map((id) => (
                            <SelectItem key={id} value={id}>
                                {id.slice(0, 8)}...
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                {threadId && (
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 bg-white/90 shadow-md"
                        onClick={() => deleteThread(threadId)}
                    >
                        <Trash2 className="h-4 w-4 text-destructive"/>
                    </Button>
                )}
            </div>
            <CopilotSidebar
                threadId={threadId || undefined}
                defaultOpen={true}
                labels={{
                    modalHeaderTitle: "Assistant",
                    welcomeMessageText: "想和小祥说些什么?",
                    chatInputPlaceholder: "Hello,World",
                }}
            />
        </>
    );
}
