import { InfoIcon, TriangleAlertIcon } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Section, Row } from "./Section"

export function TableSection() {
  return (
    <Section name="table" title="Table">
      <Table>
        <TableCaption>Recent invoices</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Invoice</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>INV001</TableCell>
            <TableCell><Badge variant="secondary">Paid</Badge></TableCell>
            <TableCell className="text-right">$250.00</TableCell>
          </TableRow>
          <TableRow data-state="selected">
            <TableCell>INV002</TableCell>
            <TableCell><Badge variant="outline">Pending</Badge></TableCell>
            <TableCell className="text-right">$150.00</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>INV003</TableCell>
            <TableCell><Badge variant="destructive">Failed</Badge></TableCell>
            <TableCell className="text-right">$350.00</TableCell>
          </TableRow>
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={2}>Total</TableCell>
            <TableCell className="text-right">$750.00</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </Section>
  )
}

export function AlertSection() {
  return (
    <Section name="alert" title="Alert">
      <Alert>
        <InfoIcon />
        <AlertTitle>Heads up</AlertTitle>
        <AlertDescription>Default alert with an icon.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <TriangleAlertIcon />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>Destructive alert.</AlertDescription>
      </Alert>
      <Alert><AlertTitle>No icon, title only</AlertTitle></Alert>
    </Section>
  )
}

export function ProgressSection() {
  return (
    <Section name="progress" title="Progress">
      <Row label="0 / 35 / 70 / 100" className="flex-col items-stretch">
        {[0, 35, 70, 100].map((v) => <Progress key={v} value={v} />)}
      </Row>
    </Section>
  )
}

export function SkeletonSection() {
  return (
    <Section name="skeleton" title="Skeleton">
      <div className="flex items-center gap-3">
        <Skeleton className="size-12 rounded-full" />
        <div className="flex flex-col gap-2">
          <Skeleton className="h-4 w-56" />
          <Skeleton className="h-4 w-40" />
        </div>
      </div>
    </Section>
  )
}
