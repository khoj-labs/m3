import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { Section, Row } from "./Section"

export function DialogSection() {
  return (
    <Section name="dialog" title="Dialog">
      <Dialog>
        <DialogTrigger render={<Button variant="outline" />}>Open dialog</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>Make changes, then save.</DialogDescription>
          </DialogHeader>
          <Input placeholder="Name" />
          <DialogFooter>
            <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
            <Button>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Section>
  )
}

export function PopoverSection() {
  return (
    <Section name="popover" title="Popover">
      <Popover>
        <PopoverTrigger render={<Button variant="outline" />}>Open popover</PopoverTrigger>
        <PopoverContent className="w-64 text-sm">Popover content with <b>rich</b> text.</PopoverContent>
      </Popover>
    </Section>
  )
}

export function SheetSection() {
  return (
    <Section name="sheet" title="Sheet">
      <Row label="Sides">
        {(["top", "right", "bottom", "left"] as const).map((side) => (
          <Sheet key={side}>
            <SheetTrigger render={<Button variant="outline" />}>{side}</SheetTrigger>
            <SheetContent side={side}>
              <SheetHeader>
                <SheetTitle>Sheet ({side})</SheetTitle>
                <SheetDescription>Slides in from the {side}.</SheetDescription>
              </SheetHeader>
              <SheetFooter><Button>Done</Button></SheetFooter>
            </SheetContent>
          </Sheet>
        ))}
      </Row>
    </Section>
  )
}

export function TooltipSection() {
  return (
    <Section name="tooltip" title="Tooltip">
      <Row label="Sides / disabled trigger wrapper">
        {(["top", "right", "bottom", "left"] as const).map((side) => (
          <Tooltip key={side}>
            <TooltipTrigger render={<Button variant="outline" />}>{side}</TooltipTrigger>
            <TooltipContent side={side}>Tooltip {side}</TooltipContent>
          </Tooltip>
        ))}
      </Row>
    </Section>
  )
}
