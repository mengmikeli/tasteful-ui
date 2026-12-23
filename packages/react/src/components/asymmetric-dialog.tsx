"use client"

import * as React from "react"
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/react/dialog"

import { cn } from "../lib/cn"

function AsymmetricDialogRoot({
  children,
  ...props
}: React.ComponentProps<typeof Dialog>) {
  return <Dialog {...props}>{children}</Dialog>
}

const AsymmetricDialogTrigger: React.ForwardRefExoticComponent<
  React.ComponentPropsWithoutRef<typeof DialogTrigger> &
    React.RefAttributes<HTMLButtonElement>
> = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<typeof DialogTrigger>
>(function AsymmetricDialogTrigger(props, ref) {
  return <DialogTrigger ref={ref} {...props} />
})

const AsymmetricDialogContent: React.ForwardRefExoticComponent<
  React.ComponentPropsWithoutRef<typeof DialogContent> &
    React.RefAttributes<HTMLDivElement>
> = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<typeof DialogContent>
>(function AsymmetricDialogContent({ className, children, ...props }, ref) {
  return (
    <>
      <DialogBackdrop className="tasteful-dialog-backdrop" />
      <DialogContent
        ref={ref}
        className={cn("tasteful-dialog-content tasteful-dialog", className)}
        {...props}
      >
        {children}
      </DialogContent>
    </>
  )
})

function AsymmetricDialogHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("tasteful-dialog-header", className)} {...props} />
}

const AsymmetricDialogTitle: React.ForwardRefExoticComponent<
  React.ComponentPropsWithoutRef<typeof DialogTitle> &
    React.RefAttributes<HTMLHeadingElement>
> = React.forwardRef<
  HTMLHeadingElement,
  React.ComponentProps<typeof DialogTitle>
>(function AsymmetricDialogTitle({ className, ...props }, ref) {
  return (
    <DialogTitle
      ref={ref}
      className={cn("tasteful-dialog-title", className)}
      {...props}
    />
  )
})

const AsymmetricDialogDescription: React.ForwardRefExoticComponent<
  React.ComponentPropsWithoutRef<typeof DialogDescription> &
    React.RefAttributes<HTMLParagraphElement>
> = React.forwardRef<
  HTMLParagraphElement,
  React.ComponentProps<typeof DialogDescription>
>(function AsymmetricDialogDescription({ className, ...props }, ref) {
  return (
    <DialogDescription
      ref={ref}
      className={cn("tasteful-dialog-description", className)}
      {...props}
    />
  )
})

function AsymmetricDialogFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("tasteful-dialog-footer", className)} {...props} />
}

const AsymmetricDialogClose: React.ForwardRefExoticComponent<
  React.ComponentPropsWithoutRef<typeof DialogClose> & {
    variant?: "primary" | "secondary"
  } & React.RefAttributes<HTMLButtonElement>
> = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<typeof DialogClose> & {
    variant?: "primary" | "secondary"
  }
>(function AsymmetricDialogClose(
  { className, variant = "primary", ...props },
  ref
) {
  return (
    <DialogClose
      ref={ref}
      className={cn(
        "tasteful-press tasteful-focusable",
        variant === "secondary" && "tasteful-press-secondary",
        className
      )}
      {...props}
    />
  )
})

const AsymmetricDialog: typeof AsymmetricDialogRoot & {
  Root: typeof AsymmetricDialogRoot
  Trigger: typeof AsymmetricDialogTrigger
  Content: typeof AsymmetricDialogContent
  Header: typeof AsymmetricDialogHeader
  Title: typeof AsymmetricDialogTitle
  Description: typeof AsymmetricDialogDescription
  Footer: typeof AsymmetricDialogFooter
  Close: typeof AsymmetricDialogClose
} = Object.assign(AsymmetricDialogRoot, {
  Root: AsymmetricDialogRoot,
  Trigger: AsymmetricDialogTrigger,
  Content: AsymmetricDialogContent,
  Header: AsymmetricDialogHeader,
  Title: AsymmetricDialogTitle,
  Description: AsymmetricDialogDescription,
  Footer: AsymmetricDialogFooter,
  Close: AsymmetricDialogClose,
})

export {
  AsymmetricDialog,
  AsymmetricDialogRoot,
  AsymmetricDialogTrigger,
  AsymmetricDialogContent,
  AsymmetricDialogHeader,
  AsymmetricDialogTitle,
  AsymmetricDialogDescription,
  AsymmetricDialogFooter,
  AsymmetricDialogClose,
}
