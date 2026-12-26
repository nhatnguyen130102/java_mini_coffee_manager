import { Button } from "@/components/ui/button";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { useAuth } from "@/features/auth";



export default function DashboardPage() {
    const { user, logout } = useAuth();

    return (
        <div className="flex min-h-screen items-center justify-center bg-background p-6">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle className="text-2xl">
                        ☕ Coffee Manager
                    </CardTitle>

                    <CardDescription>
                        Mini Java Coffee Management System
                    </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                        Welcome, {user?.email ?? "User"}!
                    </p>

                    <Button
                        variant="destructive"
                        className="w-full"
                        onClick={logout}
                    >
                        Logout
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}