"use client"

import {
    CircleUserRound,
    CreditCardIcon,
    LogOutIcon,
    SettingsIcon,
    UserIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface DropdownMenuIconsProps {
    onAccount?: () => void;
    onBilling?: () => void;
    onNotifications?: () => void;
    onSignOut?: () => void;
}

export function DropdownMenuIcons({ onAccount, onBilling, onNotifications, onSignOut }: DropdownMenuIconsProps) {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger render={<Button type="button"
                variant="ghost"
                size="icon"
                className="size-8 shrink-0"><CircleUserRound /></Button>} />
            <DropdownMenuContent>
                <DropdownMenuItem onClick={onAccount}>
                    <UserIcon />
                    Profile
                </DropdownMenuItem>
                <DropdownMenuItem onClick={onBilling}>
                    <CreditCardIcon />
                    Billing
                </DropdownMenuItem>
                <DropdownMenuItem onClick={onNotifications}>
                    <SettingsIcon />
                    Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive" onClick={onSignOut}>
                    <LogOutIcon />
                    Log out
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
