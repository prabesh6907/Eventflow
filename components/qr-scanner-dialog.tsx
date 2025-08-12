"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Camera, LinkIcon, CheckCircle } from "lucide-react"

interface QRScannerDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function QRScannerDialog({ open, onOpenChange }: QRScannerDialogProps) {
  const [scanMode, setScanMode] = useState<"camera" | "link">("camera")
  const [linkInput, setLinkInput] = useState("")
  const [isScanning, setIsScanning] = useState(false)

  const handleScan = () => {
    setIsScanning(true)
    // Simulate scanning process
    setTimeout(() => {
      setIsScanning(false)
      // Show success message or redirect
      alert("Successfully checked in to event!")
      onOpenChange(false)
    }, 2000)
  }

  const handleLinkSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (linkInput.includes("eventflow.app/checkin/")) {
      handleScan()
    } else {
      alert("Invalid check-in link")
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Event Check-in</DialogTitle>
          <DialogDescription>Scan QR code or enter check-in link to join an event</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Mode Toggle */}
          <div className="flex gap-2">
            <Button
              variant={scanMode === "camera" ? "default" : "outline"}
              onClick={() => setScanMode("camera")}
              className="flex-1"
            >
              <Camera className="h-4 w-4 mr-2" />
              Scan QR Code
            </Button>
            <Button
              variant={scanMode === "link" ? "default" : "outline"}
              onClick={() => setScanMode("link")}
              className="flex-1"
            >
              <LinkIcon className="h-4 w-4 mr-2" />
              Enter Link
            </Button>
          </div>

          {scanMode === "camera" ? (
            <div className="space-y-4">
              {/* Camera View Placeholder */}
              <div className="w-full h-64 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                {isScanning ? (
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
                    <p className="text-sm text-gray-600">Scanning...</p>
                  </div>
                ) : (
                  <div className="text-center text-gray-500">
                    <Camera className="h-12 w-12 mx-auto mb-2" />
                    <p className="text-sm">Camera view will appear here</p>
                  </div>
                )}
              </div>

              <Button onClick={handleScan} disabled={isScanning} className="w-full">
                {isScanning ? "Scanning..." : "Start Scanning"}
              </Button>
            </div>
          ) : (
            <form onSubmit={handleLinkSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="link">Check-in Link</Label>
                <Input
                  id="link"
                  placeholder="Paste your check-in link here"
                  value={linkInput}
                  onChange={(e) => setLinkInput(e.target.value)}
                  required
                />
              </div>

              <Button type="submit" className="w-full">
                <CheckCircle className="h-4 w-4 mr-2" />
                Check In
              </Button>
            </form>
          )}

          {/* Instructions */}
          <div className="text-sm text-gray-600">
            <p>
              <strong>How to check in:</strong>
            </p>
            <ul className="list-disc list-inside mt-1 space-y-1">
              <li>Get the QR code or link from the event organizer</li>
              <li>Scan the QR code or paste the secure link</li>
              <li>Your attendance will be recorded automatically</li>
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
