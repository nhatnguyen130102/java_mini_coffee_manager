import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import {
    Camera,
    KeyRound,
    Mail,
    MapPin,
    Phone,
    Save,
    ShieldCheck,
    User,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

interface ProfileFormState {
    fullName: string;
    email: string;
    phone: string;
    role: string;
    branch: string;
    staffCode: string;
}

interface PasswordFormState {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
}

const INITIAL_PROFILE: ProfileFormState = {
    fullName: "Nguyễn Quang Nhật",
    email: "nhat.nguyen@coffeepos.vn",
    phone: "0901 234 567",
    role: "Quản lý ca / Fullstack",
    branch: "Chi nhánh Quận 1 - Nguyễn Huệ",
    staffCode: "NV-001",
};

function getInitials(name: string): string {
    return name
        .trim()
        .split(/\s+/)
        .slice(-2)
        .map((part) => part[0]?.toUpperCase() ?? "")
        .join("");
}

export default function ProfilePage() {
    const [activeTab, setActiveTab] = useState<"profile" | "security">("profile");
    const [profile, setProfile] = useState<ProfileFormState>(INITIAL_PROFILE);
    const [isSavingProfile, setIsSavingProfile] = useState(false);

    const [passwords, setPasswords] = useState<PasswordFormState>({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });
    const [isSavingPassword, setIsSavingPassword] = useState(false);

    const handleSaveProfile = async (e: FormEvent) => {
        e.preventDefault();
        if (!profile.fullName.trim()) {
            toast.error("Vui lòng nhập họ và tên");
            return;
        }

        setIsSavingProfile(true);
        try {
            await new Promise((resolve) => setTimeout(resolve, 400));
            toast.success("Đã cập nhật thông tin cá nhân");
        } catch {
            toast.error("Không thể cập nhật thông tin");
        } finally {
            setIsSavingProfile(false);
        }
    };

    const handleChangePassword = async (e: FormEvent) => {
        e.preventDefault();
        if (!passwords.currentPassword || !passwords.newPassword) {
            toast.error("Vui lòng nhập đầy đủ mật khẩu");
            return;
        }
        if (passwords.newPassword.length < 8) {
            toast.error("Mật khẩu mới phải có ít nhất 8 ký tự");
            return;
        }
        if (passwords.newPassword !== passwords.confirmPassword) {
            toast.error("Mật khẩu xác nhận không khớp");
            return;
        }

        setIsSavingPassword(true);
        try {
            await new Promise((resolve) => setTimeout(resolve, 400));
            setPasswords({
                currentPassword: "",
                newPassword: "",
                confirmPassword: "",
            });
            toast.success("Đã đổi mật khẩu thành công");
        } catch {
            toast.error("Đổi mật khẩu thất bại");
        } finally {
            setIsSavingPassword(false);
        }
    };

    return (
        <div className="w-full space-y-5 px-4 py-4 sm:px-6 lg:px-8 2xl:px-10">
            {/* Header */}
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Hồ sơ cá nhân
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Quản lý thông tin tài khoản, chi nhánh làm việc và bảo mật đăng nhập.
                    </p>
                </div>

                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border bg-muted/50 px-3 py-1 text-xs font-medium text-foreground">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                    Đang hoạt động
                </span>
            </div>

            {/* Responsive Shell: dọc trên mobile/tablet, 2 cột trên desktop/ultrawide */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-[290px_minmax(0,1fr)] xl:grid-cols-[330px_minmax(0,1fr)] 2xl:grid-cols-[360px_minmax(0,1fr)]">
                {/* Cột trái: Summary + Navigation */}
                <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
                    <Card>
                        <CardContent className="space-y-5 p-5">
                            <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                                <div className="relative shrink-0">
                                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-lg font-semibold text-primary-foreground lg:h-20 lg:w-20 lg:text-xl">
                                        {getInitials(profile.fullName) || "NV"}
                                    </div>
                                    <Button
                                        type="button"
                                        size="icon"
                                        variant="secondary"
                                        className="absolute -right-1 -bottom-1 h-7 w-7 rounded-full border shadow-sm"
                                        aria-label="Đổi ảnh đại diện"
                                        onClick={() =>
                                            toast.info(
                                                "Tính năng tải ảnh đại diện sẽ gắn ở bước sau"
                                            )
                                        }
                                    >
                                        <Camera className="h-3.5 w-3.5" />
                                    </Button>
                                </div>

                                <div className="min-w-0 space-y-1">
                                    <h2 className="truncate text-lg font-semibold">
                                        {profile.fullName}
                                    </h2>
                                    <div className="flex flex-wrap items-center gap-1.5">
                                        <span className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                                            {profile.role}
                                        </span>
                                        <span className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground tabular-nums">
                                            {profile.staffCode}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <Separator />

                            <div className="space-y-2.5 text-xs text-muted-foreground">
                                <div className="flex items-center gap-2">
                                    <Mail className="h-3.5 w-3.5 shrink-0" />
                                    <span className="truncate">
                                        {profile.email}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                                    <span>{profile.branch}</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Nav tabs: ngang trên mobile, dọc trên desktop */}
                    <nav
                        aria-label="Danh mục hồ sơ"
                        className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0"
                    >
                        <Button
                            type="button"
                            variant={activeTab === "profile" ? "default" : "ghost"}
                            className={cn(
                                "shrink-0 justify-start gap-2 lg:w-full",
                                activeTab !== "profile" && "text-muted-foreground"
                            )}
                            onClick={() => setActiveTab("profile")}
                        >
                            <User className="h-4 w-4" />
                            Thông tin cá nhân
                        </Button>
                        <Button
                            type="button"
                            variant={activeTab === "security" ? "default" : "ghost"}
                            className={cn(
                                "shrink-0 justify-start gap-2 lg:w-full",
                                activeTab !== "security" && "text-muted-foreground"
                            )}
                            onClick={() => setActiveTab("security")}
                        >
                            <KeyRound className="h-4 w-4" />
                            Bảo mật & mật khẩu
                        </Button>
                    </nav>
                </aside>

                {/* Cột phải: Nội dung mở rộng theo width màn hình */}
                <section className="min-w-0">
                    {activeTab === "profile" ? (
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base">
                                    Thông tin cơ bản
                                </CardTitle>
                                <CardDescription>
                                    Thông tin này sẽ hiển thị trên phiếu ca làm việc và nhật ký thao tác.
                                </CardDescription>
                            </CardHeader>
                            <Separator />
                            <CardContent className="pt-6">
                                <form
                                    onSubmit={handleSaveProfile}
                                    className="space-y-6"
                                >
                                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
                                        <div className="space-y-1.5">
                                            <Label htmlFor="fullName">
                                                Họ và tên
                                            </Label>
                                            <Input
                                                id="fullName"
                                                value={profile.fullName}
                                                onChange={(e) =>
                                                    setProfile((prev) => ({
                                                        ...prev,
                                                        fullName: e.target.value,
                                                    }))
                                                }
                                                placeholder="Nhập họ và tên"
                                            />
                                        </div>

                                        <div className="space-y-1.5">
                                            <Label htmlFor="email">Email</Label>
                                            <Input
                                                id="email"
                                                type="email"
                                                value={profile.email}
                                                disabled
                                                className="bg-muted/50"
                                            />
                                        </div>

                                        <div className="space-y-1.5">
                                            <Label htmlFor="phone">
                                                Số điện thoại
                                            </Label>
                                            <div className="relative">
                                                <Phone className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                                <Input
                                                    id="phone"
                                                    value={profile.phone}
                                                    onChange={(e) =>
                                                        setProfile((prev) => ({
                                                            ...prev,
                                                            phone: e.target.value,
                                                        }))
                                                    }
                                                    className="pl-9"
                                                    placeholder="09xx xxx xxx"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-1.5 md:col-span-2 2xl:col-span-3">
                                            <Label htmlFor="branch">
                                                Chi nhánh mặc định
                                            </Label>
                                            <Input
                                                id="branch"
                                                value={profile.branch}
                                                onChange={(e) =>
                                                    setProfile((prev) => ({
                                                        ...prev,
                                                        branch: e.target.value,
                                                    }))
                                                }
                                            />
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-end gap-2 border-t pt-4">
                                        <Button
                                            type="button"
                                            variant="outline"
                                            disabled={isSavingProfile}
                                            onClick={() =>
                                                setProfile(INITIAL_PROFILE)
                                            }
                                        >
                                            Đặt lại
                                        </Button>
                                        <Button
                                            type="submit"
                                            disabled={isSavingProfile}
                                            className="gap-1.5"
                                        >
                                            <Save className="h-4 w-4" />
                                            {isSavingProfile
                                                ? "Đang lưu..."
                                                : "Lưu thay đổi"}
                                        </Button>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>
                    ) : (
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base">
                                    Đổi mật khẩu
                                </CardTitle>
                                <CardDescription>
                                    Nên dùng mật khẩu tối thiểu 8 ký tự, kết hợp chữ hoa, chữ thường và số.
                                </CardDescription>
                            </CardHeader>
                            <Separator />
                            <CardContent className="pt-6">
                                <form
                                    onSubmit={handleChangePassword}
                                    className="space-y-6"
                                >
                                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                                        <div className="space-y-1.5">
                                            <Label htmlFor="currentPassword">
                                                Mật khẩu hiện tại
                                            </Label>
                                            <Input
                                                id="currentPassword"
                                                type="password"
                                                value={passwords.currentPassword}
                                                onChange={(e) =>
                                                    setPasswords((prev) => ({
                                                        ...prev,
                                                        currentPassword:
                                                            e.target.value,
                                                    }))
                                                }
                                                autoComplete="current-password"
                                            />
                                        </div>

                                        <div className="space-y-1.5">
                                            <Label htmlFor="newPassword">
                                                Mật khẩu mới
                                            </Label>
                                            <Input
                                                id="newPassword"
                                                type="password"
                                                value={passwords.newPassword}
                                                onChange={(e) =>
                                                    setPasswords((prev) => ({
                                                        ...prev,
                                                        newPassword:
                                                            e.target.value,
                                                    }))
                                                }
                                                autoComplete="new-password"
                                            />
                                        </div>

                                        <div className="space-y-1.5">
                                            <Label htmlFor="confirmPassword">
                                                Xác nhận mật khẩu mới
                                            </Label>
                                            <Input
                                                id="confirmPassword"
                                                type="password"
                                                value={passwords.confirmPassword}
                                                onChange={(e) =>
                                                    setPasswords((prev) => ({
                                                        ...prev,
                                                        confirmPassword:
                                                            e.target.value,
                                                    }))
                                                }
                                                autoComplete="new-password"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex justify-end border-t pt-4">
                                        <Button
                                            type="submit"
                                            disabled={isSavingPassword}
                                        >
                                            {isSavingPassword
                                                ? "Đang cập nhật..."
                                                : "Cập nhật mật khẩu"}
                                        </Button>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>
                    )}
                </section>
            </div>
        </div>
    );
}