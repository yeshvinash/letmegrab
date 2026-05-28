import { Tooltip as TooltipPrimitive } from "radix-ui"
import { cn } from "../../../utils/cn"

function TooltipProvider({
    delayDuration = 0,
    ...props
}) {
    return (
        <TooltipPrimitive.Provider
            data-slot="tooltip-provider"
            delayDuration={delayDuration}
            {...props}
        />
    )
}

function Tooltip({
    ...props
}) {
    return <TooltipPrimitive.Root data-slot="tooltip" {...props} />
}

function TooltipTrigger({
    ...props
}) {
    return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
}

function TooltipContent({
    className,
    sideOffset = 8,
    hideArrow = false,
    children,
    ...props
}) {
    return (
        <TooltipPrimitive.Portal>
            <TooltipPrimitive.Content
                data-slot="tooltip-content"
                sideOffset={sideOffset}
                className={cn(
                    "z-50 w-fit rounded-[4px] font-plus-jakarta-sans bg-blue-500 px-4 py-3 text-white drop-shadow-[0px_22px_24px_rgba(0,0,0,0.25)]",
                    "data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0 data-[state=delayed-open]:zoom-in-95",
                    "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
                    "data-[side=bottom]:slide-in-from-top-2 data-[side=top]:slide-in-from-bottom-2",
                    "data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2",
                    className
                )}
                {...props}
            >
                {children}
                {!hideArrow && (
                    <TooltipPrimitive.Arrow
                        width={14}
                        height={7}
                        className="fill-blue-500"
                    />
                )}
            </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
    )
}

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger }
