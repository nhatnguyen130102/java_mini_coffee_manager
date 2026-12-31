import { useMemo } from "react";

import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs";
import { navigation } from "@/config/navigation";
import { useIdxSysFunctionModule } from "@/features/sys-function/services/sys-function.queries";
import SidebarPermissionTab from "../components/side-bar-permission-tab";
import FunctionMappingTab from "../components/function-mapping-tab";
import type { SidebarItem } from "../types";
import RolePage from "./role-page";
import type { SysFunction } from "@/features/sys-function";

function toSidebarCode(value: string): string {
    return value
        .replace(/^\/+/, "")
        .replace(/[^a-zA-Z0-9]+/g, "_")
        .replace(/^_+|_+$/g, "")
        .toUpperCase();
}

export default function MainPage() {
    const sidebarItems = useMemo<SidebarItem[]>(
        () =>
            navigation.map((group) => ({
                code: `GROUP_${toSidebarCode(group.title)}`,
                name: group.title,
                children: group.items.map((item) => ({
                    code: item.permission ?? toSidebarCode(item.url),
                    name: item.title,
                    path: item.url,
                })),
            })),
        []
    );

    const { data: sysFunctionsData } = useIdxSysFunctionModule({
        page: 1,
        pageSize: 100,
    });

    const functions = useMemo<SysFunction[]>(
        () =>
            (sysFunctionsData?.items ?? []).map((fn) => ({
                id: fn.id,
                code: fn.code ?? `FN_${fn.id}`,
                name: fn.name ?? "",

                module: fn.module ?? "",
                controllerName: fn.controllerName ?? "",
                methodName: fn.methodName ?? "",

                httpMethod: fn.httpMethod ?? "",
                apiPath: fn.apiPath ?? "",

                active: fn.active ?? false,
                publicApi: fn.publicApi ?? false,

                permission: fn.permission ?? null,
            })),
        [sysFunctionsData]
    );


    return (
        <div className="space-y-4">
            <Tabs defaultValue="role" className="space-y-4">
                <TabsList>
                    <TabsTrigger value="role">
                        Role
                    </TabsTrigger>

                    <TabsTrigger value="sidebar">
                        Phân quyền Sidebar
                    </TabsTrigger>

                    <TabsTrigger value="functions">
                        Cấu hình chức năng
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="role">
                    <RolePage />
                </TabsContent>

                <TabsContent value="sidebar">
                    <SidebarPermissionTab sidebarItems={sidebarItems} />
                </TabsContent>

                <TabsContent value="functions">
                    <FunctionMappingTab
                        sidebarItems={sidebarItems}
                        functions={functions}
                    />
                </TabsContent>
            </Tabs>
        </div>
    );
}
