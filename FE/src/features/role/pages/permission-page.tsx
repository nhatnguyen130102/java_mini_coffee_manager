import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs";
import FunctionMappingTab from "../components/function-mapping-tab";
import SidebarPermissionTab from "../components/side-bar-permission-tab";
import type { SidebarItem } from "../types";
import type { SysFunction } from "@/features/sys-function";


interface Props {
    sidebarItems: SidebarItem[];
    functions: SysFunction[];
}

export default function PermissionPage({
    sidebarItems,
    functions,
}: Props) {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold">
                    Quản lý phân quyền
                </h1>

                <p className="text-sm text-muted-foreground">
                    Quản lý quyền Sidebar và cấu hình API
                    cho từng chức năng.
                </p>
            </div>

            <Tabs
                defaultValue="sidebar"
                className="space-y-6"
            >
                <TabsList>
                    <TabsTrigger value="sidebar">
                        Phân quyền Sidebar
                    </TabsTrigger>

                    <TabsTrigger value="functions">
                        Cấu hình chức năng
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="sidebar">
                    <SidebarPermissionTab
                        sidebarItems={sidebarItems}
                    />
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