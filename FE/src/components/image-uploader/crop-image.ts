import type { Area } from "react-easy-crop";

export interface CropOutputOptions {
    rotation?: number; // degrees
    flipHorizontal?: boolean;
    flipVertical?: boolean;
    circle?: boolean;
    mimeType?: "image/jpeg" | "image/png" | "image/webp";
    quality?: number;
    fileName?: string;
    /** Giới hạn cạnh lớn nhất (0 = giữ nguyên kích thước vùng cắt) */
    maxDimension?: number;
}

function loadImage(src: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => resolve(img);
        img.onerror = (err) => reject(err);
        img.src = src;
    });
}

function toRadian(deg: number) {
    return (deg * Math.PI) / 180;
}

export async function getCroppedImageFile(
    imageSrc: string,
    pixelCrop: Area,
    options: CropOutputOptions = {}
): Promise<File> {
    const {
        rotation = 0,
        flipHorizontal = false,
        flipVertical = false,
        circle = false,
        mimeType = circle ? "image/png" : "image/jpeg",
        quality = 0.92,
        fileName = "image",
        maxDimension = 0,
    } = options;

    const image = await loadImage(imageSrc);
    const rotRad = toRadian(rotation);

    // Tính bounding box sau khi xoay
    const bBoxWidth =
        Math.abs(Math.cos(rotRad) * image.width) +
        Math.abs(Math.sin(rotRad) * image.height);
    const bBoxHeight =
        Math.abs(Math.sin(rotRad) * image.width) +
        Math.abs(Math.cos(rotRad) * image.height);

    const rotCanvas = document.createElement("canvas");
    rotCanvas.width = Math.round(bBoxWidth);
    rotCanvas.height = Math.round(bBoxHeight);
    const rotCtx = rotCanvas.getContext("2d");
    if (!rotCtx) throw new Error("Canvas context unavailable");

    rotCtx.translate(rotCanvas.width / 2, rotCanvas.height / 2);
    rotCtx.rotate(rotRad);
    rotCtx.scale(flipHorizontal ? -1 : 1, flipVertical ? -1 : 1);
    rotCtx.translate(-image.width / 2, -image.height / 2);
    rotCtx.drawImage(image, 0, 0);

    // Cắt theo pixelCrop
    let targetW = Math.max(1, Math.round(pixelCrop.width));
    let targetH = Math.max(1, Math.round(pixelCrop.height));

    if (maxDimension > 0 && Math.max(targetW, targetH) > maxDimension) {
        const scale = maxDimension / Math.max(targetW, targetH);
        targetW = Math.round(targetW * scale);
        targetH = Math.round(targetH * scale);
    }

    const outCanvas = document.createElement("canvas");
    outCanvas.width = targetW;
    outCanvas.height = targetH;
    const outCtx = outCanvas.getContext("2d");
    if (!outCtx) throw new Error("Output canvas context unavailable");

    if (circle) {
        outCtx.save();
        outCtx.beginPath();
        outCtx.arc(
            targetW / 2,
            targetH / 2,
            Math.min(targetW, targetH) / 2,
            0,
            Math.PI * 2
        );
        outCtx.closePath();
        outCtx.clip();
    }

    outCtx.drawImage(
        rotCanvas,
        pixelCrop.x,
        pixelCrop.y,
        pixelCrop.width,
        pixelCrop.height,
        0,
        0,
        targetW,
        targetH
    );

    if (circle) {
        outCtx.restore();
    }

    const finalMime = circle ? "image/png" : mimeType;
    const ext =
        finalMime === "image/png"
            ? "png"
            : finalMime === "image/webp"
                ? "webp"
                : "jpg";

    const cleanBase = fileName.replace(/\.[^/.]+$/, "");

    return new Promise<File>((resolve, reject) => {
        outCanvas.toBlob(
            (blob) => {
                if (!blob) {
                    reject(new Error("Không thể tạo file ảnh"));
                    return;
                }
                resolve(
                    new File([blob], `${cleanBase}.${ext}`, { type: finalMime })
                );
            },
            finalMime,
            finalMime === "image/png" ? undefined : quality
        );
    });
}