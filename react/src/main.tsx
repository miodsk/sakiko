import {createRoot} from 'react-dom/client'
import {RouterProvider} from 'react-router'
import './index.css'
import router from './router'
import {CopilotKit} from "@copilotkit/react-core";
import "@copilotkit/react-ui/v2/styles.css";
import {extensions} from 'pixi.js'
import {Live2DPlugin} from 'untitled-pixi-live2d-engine'

extensions.add(Live2DPlugin)
createRoot(document.getElementById('root')!).render(
    <CopilotKit publicApiKey="ck_pub_21ba223a2311797e0ad0cc12f70b7861"
                runtimeUrl={"http://localhost:4002/api/copilotkit"} agent={'sakiko'} useSingleEndpoint={false}>
        <RouterProvider router={router}/>
    </CopilotKit>
)
