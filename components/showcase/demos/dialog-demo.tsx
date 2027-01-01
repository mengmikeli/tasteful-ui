"use client"

import * as React from "react"

import { AgentInspector } from "@/components/showcase/agent-inspector"
import { CompareGrid, Panel } from "@/components/showcase/demo-section"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Switch } from "@/components/ui/switch"
import { AsymmetricDialog } from "@tasteful-ui/react"

function StockDialog({ slow }: { slow: boolean }) {
  return (
    <Dialog>
      <DialogTrigger render={<Button />}>Open dialog</DialogTrigger>
      <DialogContent
        className={slow ? "stock-dialog tasteful-motion-slow" : "stock-dialog"}
      >
        <DialogHeader>
          <DialogTitle>Invite a teammate</DialogTitle>
          <DialogDescription>
            They get an email with a link to join this workspace.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter showCloseButton>
          <Button>Send invite</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function TastefulDialog() {
  return (
    <AsymmetricDialog>
      <AsymmetricDialog.Trigger className="tasteful-press">
        Open dialog
      </AsymmetricDialog.Trigger>
      <AsymmetricDialog.Content>
        <AsymmetricDialog.Header>
          <AsymmetricDialog.Title>Invite a teammate</AsymmetricDialog.Title>
          <AsymmetricDialog.Description>
            They get an email with a link to join this workspace.
          </AsymmetricDialog.Description>
        </AsymmetricDialog.Header>
        <AsymmetricDialog.Footer>
          <AsymmetricDialog.Close variant="secondary">
            Cancel
          </AsymmetricDialog.Close>
          <AsymmetricDialog.Close>Send invite</AsymmetricDialog.Close>
        </AsymmetricDialog.Footer>
      </AsymmetricDialog.Content>
    </AsymmetricDialog>
  )
}

function DialogDemo() {
  const [slow, setSlow] = React.useState(false)

  return (
    <>
      <div className="mb-4 flex items-center gap-2 text-sm">
        <Switch
          checked={slow}
          onCheckedChange={(next) => setSlow(next)}
          id="slow-mo"
        />
        <label htmlFor="slow-mo">0.5× slow motion</label>
      </div>
      <CompareGrid>
        <Panel label="Stock" hint="250ms in and out" align="center">
          <div className="flex items-center justify-center">
            <StockDialog slow={slow} />
          </div>
        </Panel>
        <Panel label="Tasteful" hint="250ms enter, 150ms exit" align="center">
          <div className="flex items-center justify-center">
            <TastefulDialog />
          </div>
        </Panel>
      </CompareGrid>
      <AgentInspector craftState={{ slowMotion: slow }} />
    </>
  )
}

export { DialogDemo }
