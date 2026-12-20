"use client"

import * as React from "react"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type AsymmetricDialogProps = {
  trigger: React.ReactNode
  title: string
  description: string
  slow?: boolean
  confirmLabel?: string
}

function AsymmetricDialog({
  trigger,
  title,
  description,
  slow = false,
  confirmLabel = "Done",
}: AsymmetricDialogProps) {
  return (
    <Dialog>
      <DialogTrigger render={trigger as React.ReactElement} />
      <DialogContent
        className={cn(
          "tasteful-asymmetric-dialog",
          slow && "tasteful-motion-slow"
        )}
      >
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogCloseButton />
          <Button>{confirmLabel}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function DialogCloseButton() {
  return (
    <Button variant="outline" data-slot="dialog-cancel">
      Cancel
    </Button>
  )
}

export { AsymmetricDialog }
