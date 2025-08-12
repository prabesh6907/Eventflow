"use client"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Copy, Download, Share } from "lucide-react"

interface QRCodeDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  event: any
}

export function QRCodeDialog({ open, onOpenChange, event }: QRCodeDialogProps) {
  if (!event) return null

  const checkInUrl = `https://eventflow.app/checkin/${event.id}`

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Event Check-in</DialogTitle>
          <DialogDescription>QR code and secure link for {event.title}</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* QR Code Placeholder */}
          <div className="flex justify-center">
            <div className="w-48 h-48 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
              <div className="text-center text-gray-500">
                <div className="w-24 h-24 mx-auto mb-2 bg-black"></div>
                <p className="text-sm">QR Code</p>
              </div>
            </div>
          </div>

          {/* Secure Link */}
          <div className="space-y-2">
            <Label>Secure Check-in Link</Label>
            <div className="flex gap-2">
              <Input value={checkInUrl} readOnly />
              <Button variant="outline" size="sm" onClick={() => copyToClipboard(checkInUrl)}>
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Instructions */}
          <div className="text-sm text-gray-600 space-y-2">
            <p>
              <strong>Instructions:</strong>
            </p>
            <ul className="list-disc list-inside space-y-1">
              <li>Share the QR code or link with participants</li>
              <li>Participants can scan the QR code or click the link to check in</li>
              <li>Check-in will be recorded automatically</li>
            </ul>
          </div>
        </div>

        <DialogFooter className="flex gap-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Download QR
          </Button>
          <Button variant="outline">
            <Share className="h-4 w-4 mr-2" />
            Share Link
          </Button>
          <Button onClick={() => onOpenChange(false)}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
