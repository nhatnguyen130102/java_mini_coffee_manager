import {
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
    type ChangeEvent,
    type DragEvent,
} from "react";

import Cropper, { type Area } from "react-easy-crop";

import {
    Check,
    Circle,
    Crop,
    FlipHorizontal2,
    FlipVertical2,
    ImagePlus,
    Loader2,
    RotateCcw,
    RotateCw,
    Square,
    Trash2,
    Upload,
} from "lucide-react";

import { toast } from "@/lib/toast";

import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import { Label } from "@/components/ui/label";

import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";

import { cn } from "@/lib/utils";

import type {
    ImageUploadValue,
    SysFileDto,
} from "@/types/file.types";

import { getCroppedImageFile } from "./crop-image";
import { Separator } from "@base-ui/react";

// ============================================================
// Types
// ============================================================

type AspectPreset =
    | "circle"
    | "1:1"
    | "4:3"
    | "16:9"
    | "free";

interface AspectOption {
    key: AspectPreset;
    label: string;
    aspect: number | undefined;
}

const ASPECT_OPTIONS: AspectOption[] = [
    {
        key: "circle",
        label: "Tròn",
        aspect: 1,
    },
    {
        key: "1:1",
        label: "1:1",
        aspect: 1,
    },
    {
        key: "4:3",
        label: "4:3",
        aspect: 4 / 3,
    },
    {
        key: "16:9",
        label: "16:9",
        aspect: 16 / 9,
    },
    {
        key: "free",
        label: "Tự do",
        aspect: undefined,
    },
];

export interface ImageUploaderProps {
    initialFile?: SysFileDto | null;

    value?: ImageUploadValue;

    onChange?: (value: ImageUploadValue) => void;

    defaultCircle?: boolean;

    defaultAspect?: AspectPreset;

    maxSizeMB?: number;

    maxDimension?: number;

    variant?: "card" | "avatar";

    disabled?: boolean;

    className?: string;
}

// ============================================================
// Helpers
// ============================================================

function resolveFileUrl(
    file?: SysFileDto | null
): string | undefined {
    if (!file) return undefined;

    if (file.url) return file.url;

    if (file.filePath?.startsWith("http")) {
        return file.filePath;
    }

    return file.filePath
        ? `/${file.filePath.replace(/^\/+/, "")}`
        : undefined;
}

function formatFileSize(size?: number): string {
    if (size === undefined || size === null) {
        return "Không rõ dung lượng";
    }

    if (size < 1024) {
        return `${size} B`;
    }

    if (size < 1024 * 1024) {
        return `${(size / 1024).toFixed(1)} KB`;
    }

    return `${(size / (1024 * 1024)).toFixed(2)} MB`;
}

// ============================================================
// Reusable icon button
// ============================================================

interface IconActionProps {
    label: string;
    icon: React.ReactNode;
    onClick: () => void;
    disabled?: boolean;
    destructive?: boolean;
}

function IconAction({
    label,
    icon,
    onClick,
    disabled,
    destructive = false,
}: IconActionProps) {
    return (
        <Tooltip>
            <TooltipTrigger
                render={
                    <Button
                        type="button"
                        size="icon-sm"
                        variant="outline"
                        disabled={disabled}
                        onClick={onClick}
                        aria-label={label}
                        className={cn(
                            "size-8 rounded-lg shadow-none",
                            "transition-colors",
                            destructive &&
                            "text-destructive hover:bg-destructive/10 hover:text-destructive"
                        )}
                    />
                }
            >
                {icon}
            </TooltipTrigger>

            <TooltipContent>
                {label}
            </TooltipContent>
        </Tooltip>
    );
}

// ============================================================
// ImageUploader
// ============================================================

export function ImageUploader({
    initialFile = null,
    value,
    onChange,

    defaultCircle = false,
    defaultAspect,

    maxSizeMB = 10,
    maxDimension = 1600,

    variant = "card",

    disabled = false,
    className,
}: ImageUploaderProps) {
    const inputRef = useRef<HTMLInputElement>(null);

    // --------------------------------------------------------
    // Value management
    // --------------------------------------------------------

    const [internalValue, setInternalValue] =
        useState<ImageUploadValue>({
            file: null,
            existingFile: initialFile,
            removed: false,
        });

    const isControlled = value !== undefined;

    const currentValue = isControlled
        ? value
        : internalValue;

    useEffect(() => {
        if (!isControlled) {
            setInternalValue({
                file: null,
                existingFile: initialFile,
                removed: false,
            });
        }
    }, [initialFile, isControlled]);

    const emitChange = useCallback(
        (next: ImageUploadValue) => {
            if (!isControlled) {
                setInternalValue(next);
            }

            onChange?.(next);
        },
        [isControlled, onChange]
    );

    // --------------------------------------------------------
    // Preview
    // --------------------------------------------------------

    const newFilePreview = useMemo(() => {
        if (!currentValue.file) return null;

        return URL.createObjectURL(currentValue.file);
    }, [currentValue.file]);

    useEffect(() => {
        return () => {
            if (newFilePreview) {
                URL.revokeObjectURL(newFilePreview);
            }
        };
    }, [newFilePreview]);

    const displayUrl =
        newFilePreview ??
        (!currentValue.removed
            ? resolveFileUrl(currentValue.existingFile)
            : undefined);

    const displayName =
        currentValue.file?.name ??
        (!currentValue.removed
            ? currentValue.existingFile?.fileName
            : undefined);

    const fileSize =
        currentValue.file?.size ??
        currentValue.existingFile?.fileSize;

    const hasImage = Boolean(displayUrl);

    // --------------------------------------------------------
    // Editor state
    // --------------------------------------------------------

    const [editorOpen, setEditorOpen] = useState(false);

    const [editorSrc, setEditorSrc] =
        useState<string | null>(null);

    const [editorFileName, setEditorFileName] =
        useState("image.jpg");

    const [isDragging, setIsDragging] = useState(false);

    const [isApplying, setIsApplying] = useState(false);

    const initialPreset: AspectPreset =
        defaultAspect ??
        (defaultCircle ? "circle" : "4:3");

    const [preset, setPreset] =
        useState<AspectPreset>(initialPreset);

    const [crop, setCrop] = useState({
        x: 0,
        y: 0,
    });

    const [zoom, setZoom] = useState(1);

    const [rotation, setRotation] = useState(0);

    const [flipH, setFlipH] = useState(false);

    const [flipV, setFlipV] = useState(false);

    const [croppedAreaPixels, setCroppedAreaPixels] =
        useState<Area | null>(null);

    const [cropSize, setCropSize] = useState<
        { width: number; height: number } | undefined
    >(undefined);

    const editorObjectUrlRef = useRef<string | null>(null);

    const activePreset =
        ASPECT_OPTIONS.find(
            (option) => option.key === preset
        ) ?? ASPECT_OPTIONS[2];

    // --------------------------------------------------------
    // Cleanup editor object URL
    // --------------------------------------------------------

    const revokeEditorUrl = useCallback(() => {
        if (editorObjectUrlRef.current) {
            URL.revokeObjectURL(editorObjectUrlRef.current);
            editorObjectUrlRef.current = null;
        }
    }, []);

    useEffect(() => {
        return () => {
            revokeEditorUrl();
        };
    }, [revokeEditorUrl]);

    // --------------------------------------------------------
    // File selection
    // --------------------------------------------------------

    const openFilePicker = () => {
        if (disabled) return;

        inputRef.current?.click();
    };

    const resetEditor = () => {
        setCrop({ x: 0, y: 0 });
        setZoom(1);
        setRotation(0);

        setFlipH(false);
        setFlipV(false);

        setCroppedAreaPixels(null);
        setCropSize(undefined);

        setPreset(initialPreset);
    };

    const openEditorWithFile = (file: File) => {
        if (disabled) return;

        if (!file.type.startsWith("image/")) {
            toast.error("Chỉ hỗ trợ file hình ảnh");
            return;
        }

        if (file.size > maxSizeMB * 1024 * 1024) {
            toast.error(
                `Ảnh vượt quá dung lượng ${maxSizeMB}MB`
            );
            return;
        }

        revokeEditorUrl();

        const url = URL.createObjectURL(file);

        editorObjectUrlRef.current = url;

        setEditorSrc(url);
        setEditorFileName(file.name);

        resetEditor();

        setEditorOpen(true);
    };

    const handleInputChange = (
        event: ChangeEvent<HTMLInputElement>
    ) => {
        const file = event.target.files?.[0];

        event.target.value = "";

        if (file) {
            openEditorWithFile(file);
        }
    };

    // --------------------------------------------------------
    // Drag and drop
    // --------------------------------------------------------

    const handleDragOver = (
        event: DragEvent<HTMLDivElement>
    ) => {
        event.preventDefault();

        if (!disabled) {
            setIsDragging(true);
        }
    };

    const handleDragLeave = (
        event: DragEvent<HTMLDivElement>
    ) => {
        if (
            !event.currentTarget.contains(
                event.relatedTarget as Node | null
            )
        ) {
            setIsDragging(false);
        }
    };

    const handleDrop = (
        event: DragEvent<HTMLDivElement>
    ) => {
        event.preventDefault();

        setIsDragging(false);

        if (disabled) return;

        const file = event.dataTransfer.files?.[0];

        if (file) {
            openEditorWithFile(file);
        }
    };

    // --------------------------------------------------------
    // Edit existing image
    // --------------------------------------------------------

    const handleOpenEditExisting = async () => {
        if (!displayUrl || disabled) return;

        try {
            const response = await fetch(displayUrl, {
                mode: "cors",
            });

            if (!response.ok) {
                throw new Error("Không tải được ảnh");
            }

            const blob = await response.blob();

            const file = new File(
                [blob],
                displayName || "current-image.png",
                {
                    type: blob.type || "image/png",
                }
            );

            openEditorWithFile(file);
        } catch {
            toast.info(
                "Không tải được ảnh cũ để chỉnh sửa. Vui lòng chọn ảnh mới."
            );

            openFilePicker();
        }
    };

    // --------------------------------------------------------
    // Remove image
    // --------------------------------------------------------

    const handleRemove = () => {
        emitChange({
            file: null,
            existingFile: currentValue.existingFile,
            removed: true,
        });
    };

    // --------------------------------------------------------
    // Crop
    // --------------------------------------------------------

    const closeEditor = (open: boolean) => {
        if (!open && isApplying) return;

        setEditorOpen(open);

        if (!open) {
            setEditorSrc(null);
            revokeEditorUrl();
        }
    };

    const handleApplyCrop = async () => {
        if (!editorSrc || !croppedAreaPixels) {
            toast.error("Chưa xác định được vùng cắt ảnh");
            return;
        }

        setIsApplying(true);

        try {
            const outputFile = await getCroppedImageFile(
                editorSrc,
                croppedAreaPixels,
                {
                    rotation,
                    flipHorizontal: flipH,
                    flipVertical: flipV,
                    circle: preset === "circle",
                    fileName: editorFileName,
                    maxDimension,
                }
            );

            emitChange({
                file: outputFile,
                existingFile: currentValue.existingFile,
                removed: false,
            });

            closeEditor(false);

            toast.success("Đã áp dụng chỉnh sửa ảnh");
        } catch {
            toast.error(
                "Không thể xử lý ảnh. Vui lòng thử lại."
            );
        } finally {
            setIsApplying(false);
        }
    };

    // --------------------------------------------------------
    // Render
    // --------------------------------------------------------

    return (
        <div className={cn("w-full space-y-2", className)}>
            {/* File input */}
            <input
                ref={inputRef}
                type="file"
                accept="image/*"
                className="hidden"
                disabled={disabled}
                onChange={handleInputChange}
            />

            {/* =================================================
                AVATAR VARIANT
            ================================================= */}

            {variant === "avatar" ? (
                <div className="flex items-center gap-4">
                    <Avatar className="size-20 border shadow-sm">
                        <AvatarImage
                            src={displayUrl}
                            alt={displayName ?? "Avatar"}
                        />

                        <AvatarFallback className="bg-muted">
                            <ImagePlus className="size-6 text-muted-foreground" />
                        </AvatarFallback>
                    </Avatar>

                    <div className="flex min-w-0 flex-col gap-2">
                        <p className="text-sm font-medium">
                            Ảnh đại diện
                        </p>

                        <div className="flex flex-wrap gap-2">
                            <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                disabled={disabled}
                                onClick={openFilePicker}
                            >
                                <Upload className="size-4" />
                                {hasImage ? "Đổi ảnh" : "Tải ảnh"}
                            </Button>

                            {hasImage && (
                                <>
                                    <IconAction
                                        label="Chỉnh sửa ảnh"
                                        icon={<Crop className="size-4" />}
                                        onClick={handleOpenEditExisting}
                                        disabled={disabled}
                                    />

                                    <IconAction
                                        label="Xóa ảnh"
                                        icon={<Trash2 className="size-4" />}
                                        onClick={handleRemove}
                                        disabled={disabled}
                                        destructive
                                    />
                                </>
                            )}
                        </div>
                    </div>
                </div>
            ) : (
                /* =================================================
                   CARD VARIANT
                ================================================= */

                <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className="w-full"
                >
                    {hasImage ? (
                        /* -----------------------------------------
                           Compact image preview
                        ----------------------------------------- */

                        <div
                            className={cn(
                                "flex min-w-0 items-center gap-3",
                                "rounded-xl border border-border/70",
                                "bg-card p-3",
                                "transition-colors hover:bg-muted/20",
                                isDragging &&
                                "border-primary bg-primary/5"
                            )}
                        >
                            {/* Preview */}
                            <div
                                className={cn(
                                    "relative size-20 shrink-0",
                                    "overflow-hidden border bg-muted",
                                    defaultCircle
                                        ? "rounded-full"
                                        : "rounded-lg"
                                )}
                            >
                                <img
                                    src={displayUrl}
                                    alt={displayName ?? "Ảnh sản phẩm"}
                                    className="size-full object-cover"
                                />
                            </div>

                            {/* File info */}
                            <div className="flex min-w-0 flex-1 flex-col gap-2">
                                <div className="flex min-w-0 items-center gap-2">
                                    <p
                                        className="min-w-0 flex-1 truncate text-sm font-medium max-w-[280px]"
                                        title={displayName}
                                    >
                                        {displayName}
                                    </p>

                                    <Badge
                                        variant="secondary"
                                        className="shrink-0 text-[10px]"
                                    >
                                        {currentValue.file
                                            ? "Ảnh mới"
                                            : "Đã lưu"}
                                    </Badge>
                                </div>

                                <p className="text-xs text-muted-foreground">
                                    {formatFileSize(fileSize)}
                                </p>

                                {/* Actions */}
                                <div className="flex items-center gap-1.5">
                                    <IconAction
                                        label="Đổi ảnh"
                                        icon={<Upload className="size-4" />}
                                        onClick={openFilePicker}
                                        disabled={disabled}
                                    />

                                    <IconAction
                                        label="Cắt / xoay ảnh"
                                        icon={<Crop className="size-4" />}
                                        onClick={handleOpenEditExisting}
                                        disabled={disabled}
                                    />

                                    <IconAction
                                        label="Xóa ảnh"
                                        icon={<Trash2 className="size-4" />}
                                        onClick={handleRemove}
                                        disabled={disabled}
                                        destructive
                                    />
                                </div>
                            </div>
                        </div>
                    ) : (
                        /* -----------------------------------------
                           Empty upload zone
                        ----------------------------------------- */

                        <button
                            type="button"
                            disabled={disabled}
                            onClick={openFilePicker}
                            className={cn(
                                "group flex min-h-36 w-full",
                                "flex-col items-center justify-center gap-2",
                                "rounded-xl border-2 border-dashed",
                                "border-border/70 bg-muted/20",
                                "px-4 py-6 text-center",
                                "transition-all duration-200",
                                "hover:border-primary/50 hover:bg-primary/5",
                                "focus-visible:outline-none",
                                "focus-visible:ring-2 focus-visible:ring-ring",
                                isDragging &&
                                "border-primary bg-primary/10",
                                disabled &&
                                "cursor-not-allowed opacity-50"
                            )}
                        >
                            <div
                                className={cn(
                                    "flex size-11 items-center justify-center",
                                    "rounded-xl border bg-background shadow-sm",
                                    "transition-transform duration-200",
                                    "group-hover:scale-105"
                                )}
                            >
                                <ImagePlus className="size-5 text-primary" />
                            </div>

                            <p className="text-sm font-medium">
                                Kéo thả ảnh vào đây
                            </p>

                            <p className="text-xs text-muted-foreground">
                                hoặc nhấn để chọn ảnh
                            </p>

                            <p className="mt-1 text-[11px] text-muted-foreground">
                                PNG, JPG, WEBP · Tối đa {maxSizeMB}MB
                            </p>
                        </button>
                    )}
                </div>
            )}

            {/* =================================================
                IMAGE EDITOR DIALOG
            ================================================= */}

            <Dialog open={editorOpen} onOpenChange={closeEditor}>
                <DialogContent
                    className={cn(
                        "!w-[min(96vw,1200px)] !max-w-none",
                        "max-h-[94vh] overflow-hidden",
                        "flex flex-col gap-0 p-0",
                        "rounded-2xl"
                    )}
                >
                    {/* ================= HEADER ================= */}
                    <DialogHeader className="shrink-0 border-b px-6 py-4">
                        <DialogTitle className="flex items-center gap-3 text-lg">
                            <div className="flex size-9 items-center justify-center rounded-xl bg-primary/10">
                                <Crop className="size-5 text-primary" />
                            </div>

                            <div className="flex flex-col gap-0.5">
                                <span>Chỉnh sửa hình ảnh</span>
                                <span className="text-xs font-normal text-muted-foreground">
                                    Cắt, xoay và điều chỉnh hình ảnh
                                </span>
                            </div>
                        </DialogTitle>
                    </DialogHeader>

                    {/* ================= BODY ================= */}
                    <div className="grid min-h-0 flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-[minmax(0,1fr)_320px] lg:overflow-hidden">
                        {/* LEFT: IMAGE EDITOR */}
                        <div className="flex min-h-0 flex-col gap-3 border-b bg-muted/20 p-4 lg:border-r lg:border-b-0 lg:p-5">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-medium text-muted-foreground">
                                    Xem trước hình ảnh
                                </span>

                                <Badge variant="secondary" className="text-xs">
                                    {activePreset.label}
                                </Badge>
                            </div>

                            {/* Crop area */}
                            <div
                                className={cn(
                                    "relative min-h-[280px] w-full flex-1",
                                    "overflow-hidden rounded-xl",
                                    "border border-border/60",
                                    "bg-zinc-950",
                                    "sm:min-h-[360px]",
                                    "lg:min-h-[480px]"
                                )}
                            >
                                {editorSrc && (
                                    <Cropper
                                        image={editorSrc}
                                        crop={crop}
                                        zoom={zoom}
                                        rotation={rotation}
                                        aspect={activePreset.aspect}
                                        cropSize={
                                            preset === "free"
                                                ? cropSize
                                                : undefined
                                        }
                                        cropShape={
                                            preset === "circle"
                                                ? "round"
                                                : "rect"
                                        }
                                        showGrid
                                        onCropChange={setCrop}
                                        onZoomChange={setZoom}
                                        onRotationChange={setRotation}
                                        onCropComplete={(_, areaPixels) =>
                                            setCroppedAreaPixels(areaPixels)
                                        }
                                    />
                                )}
                            </div>

                            <p className="text-center text-xs text-muted-foreground">
                                Kéo ảnh để điều chỉnh vị trí trong khung cắt
                            </p>
                        </div>

                        {/* RIGHT: CONTROLS */}
                        <div className="flex min-h-0 flex-col overflow-y-auto p-5">
                            <div className="space-y-6">
                                {/* Aspect ratio */}
                                <div className="space-y-3">
                                    <Label className="text-sm font-semibold">
                                        Tỷ lệ khung hình
                                    </Label>

                                    <div className="grid grid-cols-3 gap-2">
                                        {ASPECT_OPTIONS.map((option) => {
                                            const active = preset === option.key;

                                            return (
                                                <Button
                                                    key={option.key}
                                                    type="button"
                                                    size="sm"
                                                    variant={
                                                        active ? "default" : "outline"
                                                    }
                                                    onClick={() => {
                                                        setPreset(option.key);
                                                        setCroppedAreaPixels(null);

                                                        setCropSize(
                                                            option.key === "free"
                                                                ? {
                                                                    width: 320,
                                                                    height: 220,
                                                                }
                                                                : undefined
                                                        );
                                                    }}
                                                    className="h-9 gap-1 rounded-lg px-2 text-xs"
                                                >
                                                    {option.key === "circle" ? (
                                                        <Circle className="size-3.5" />
                                                    ) : (
                                                        <Square className="size-3.5" />
                                                    )}

                                                    {option.label}
                                                </Button>
                                            );
                                        })}
                                    </div>
                                </div>

                                <Separator />

                                {/* Zoom */}
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <Label className="text-sm font-medium">
                                            Phóng to
                                        </Label>

                                        <span className="text-xs tabular-nums text-muted-foreground">
                                            {zoom.toFixed(2)}x
                                        </span>
                                    </div>

                                    <input
                                        type="range"
                                        min={1}
                                        max={3}
                                        step={0.05}
                                        value={zoom}
                                        onChange={(event) =>
                                            setZoom(Number(event.target.value))
                                        }
                                        className="w-full cursor-pointer accent-primary"
                                    />
                                </div>

                                {/* Rotation */}
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <Label className="text-sm font-medium">
                                            Góc xoay
                                        </Label>

                                        <span className="text-xs tabular-nums text-muted-foreground">
                                            {rotation}°
                                        </span>
                                    </div>

                                    <input
                                        type="range"
                                        min={-180}
                                        max={180}
                                        step={1}
                                        value={rotation}
                                        onChange={(event) =>
                                            setRotation(Number(event.target.value))
                                        }
                                        className="w-full cursor-pointer accent-primary"
                                    />

                                    <div className="grid grid-cols-2 gap-2">
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={() =>
                                                setRotation((value) => value - 90)
                                            }
                                        >
                                            <RotateCcw className="size-4" />
                                            -90°
                                        </Button>

                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={() =>
                                                setRotation((value) => value + 90)
                                            }
                                        >
                                            <RotateCw className="size-4" />
                                            +90°
                                        </Button>
                                    </div>
                                </div>

                                <Separator />

                                {/* Flip */}
                                <div className="space-y-3">
                                    <Label className="text-sm font-semibold">
                                        Lật hình ảnh
                                    </Label>

                                    <div className="grid grid-cols-2 gap-2">
                                        <Button
                                            type="button"
                                            size="sm"
                                            variant={
                                                flipH ? "secondary" : "outline"
                                            }
                                            onClick={() =>
                                                setFlipH((value) => !value)
                                            }
                                        >
                                            <FlipHorizontal2 className="size-4" />
                                            Ngang
                                        </Button>

                                        <Button
                                            type="button"
                                            size="sm"
                                            variant={
                                                flipV ? "secondary" : "outline"
                                            }
                                            onClick={() =>
                                                setFlipV((value) => !value)
                                            }
                                        >
                                            <FlipVertical2 className="size-4" />
                                            Dọc
                                        </Button>
                                    </div>
                                </div>

                                {/* Free crop size */}
                                {preset === "free" && cropSize && (
                                    <>
                                        <Separator />

                                        <div className="space-y-4">
                                            <Label className="text-sm font-semibold">
                                                Kích thước khung
                                            </Label>

                                            <div className="space-y-2">
                                                <div className="flex justify-between text-xs">
                                                    <span>Chiều rộng</span>
                                                    <span>{cropSize.width}px</span>
                                                </div>

                                                <input
                                                    type="range"
                                                    min={140}
                                                    max={560}
                                                    step={10}
                                                    value={cropSize.width}
                                                    onChange={(event) =>
                                                        setCropSize((current) => ({
                                                            width: Number(
                                                                event.target.value
                                                            ),
                                                            height:
                                                                current?.height ?? 220,
                                                        }))
                                                    }
                                                    className="w-full accent-primary"
                                                />
                                            </div>

                                            <div className="space-y-2">
                                                <div className="flex justify-between text-xs">
                                                    <span>Chiều cao</span>
                                                    <span>{cropSize.height}px</span>
                                                </div>

                                                <input
                                                    type="range"
                                                    min={120}
                                                    max={340}
                                                    step={10}
                                                    value={cropSize.height}
                                                    onChange={(event) =>
                                                        setCropSize((current) => ({
                                                            width:
                                                                current?.width ?? 320,
                                                            height: Number(
                                                                event.target.value
                                                            ),
                                                        }))
                                                    }
                                                    className="w-full accent-primary"
                                                />
                                            </div>
                                        </div>
                                    </>
                                )}

                                <Separator />

                                {/* Reset */}
                                <Button
                                    type="button"
                                    variant="ghost"
                                    className="w-full justify-center gap-2"
                                    onClick={resetEditor}
                                >
                                    <RotateCcw className="size-4" />
                                    Đặt lại chỉnh sửa
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* ================= FOOTER ================= */}
                    <DialogFooter className="shrink-0 border-t bg-background px-6 py-4 m-0">
                        <Button
                            type="button"
                            variant="outline"
                            disabled={isApplying}
                            onClick={() => closeEditor(false)}
                        >
                            Hủy
                        </Button>

                        <Button
                            type="button"
                            disabled={isApplying || !croppedAreaPixels}
                            onClick={handleApplyCrop}
                            className="min-w-32 gap-2"
                        >
                            {isApplying ? (
                                <>
                                    <Loader2 className="size-4 animate-spin" />
                                    Đang xử lý...
                                </>
                            ) : (
                                <>
                                    <Check className="size-4" />
                                    Áp dụng
                                </>
                            )}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}