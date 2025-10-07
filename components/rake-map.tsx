"use client"

import { useState, useRef, useEffect} from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"

interface Rake {
  id: string
  lat: number
  lng: number
  status: "on-time" | "delayed" | "loading"
  origin: string
  destination: string
  cargo: string
  eta: string
  progress: number
}

const rakes: Rake[] = [
  {
    id: "RK-2401",
    lat: 28.6,
    lng: 77.2,
    status: "on-time",
    origin: "Bhilai",
    destination: "Delhi",
    cargo: "Steel Coils - 2,400 tons",
    eta: "14:30 Today",
    progress: 65,
  },
 
  {
    id: "RK-2403",
    lat: 22.5,
    lng: 88.3,
    status: "delayed",
    origin: "Durgapur",
    destination: "Kolkata",
    cargo: "Steel Rods - 2,100 tons",
    eta: "11:20 Today",
    progress: 88,
  },
  {
    id: "RK-2404",
    lat: 13.0,
    lng: 80.2,
    status: "loading",
    origin: "Bokaro",
    destination: "Chennai",
    cargo: "Steel Sheets - 2,600 tons",
    eta: "Tomorrow 09:00",
    progress: 15,
  },
  {
    id: "RK-2405",
    lat: 23.0,
    lng: 72.5,
    status: "on-time",
    origin: "Bhilai",
    destination: "Ahmedabad",
    cargo: "Steel Billets - 2,200 tons",
    eta: "16:15 Today",
    progress: 55,
  },
]

function convertCoorToXY(lat: number, lng: number, width: number, height: number) {
   const minLat = 6.5;
  const maxLat = 37.1;
  const minLng = 70.0;
  const maxLng = 97.0;

  // Compute ratios
  const latRatio = (maxLat - minLat) / (maxLng - minLng);
  const mapRatio = height / width;

  // Adjust latitude scaling if SVG is taller than geographic ratio
  let yOffset = 0;
  let effectiveHeight = height;
  if (mapRatio > latRatio) {
    // SVG is taller → add top/bottom margins
    effectiveHeight = width * latRatio;
    yOffset = (height - effectiveHeight) / 2;
  }

  // Adjust longitude scaling if SVG is wider
  let xOffset = 0;
  let effectiveWidth = width;
  if (mapRatio < latRatio) {
    // SVG is wider → add left/right margins
    effectiveWidth = height / latRatio;
    xOffset = (width - effectiveWidth) / 2;
  }

  // Normalize lat/lng → pixel coordinates
  const x = ((lng - minLng) / (maxLng - minLng)) * effectiveWidth + xOffset;
  const y = ((maxLat - lat) / (maxLat - minLat)) * effectiveHeight + yOffset;

  return { x, y };
}

export function RakeMap() {
  const [selectedRake, setSelectedRake] = useState<Rake | null>(null)
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });
  const mapRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)

  const [imageSize, setImageSize] = useState({ width: 0, height: 0})

  useEffect(() => {
    const updateSize = () => {
      if (imageRef.current && mapRef.current) {
        const containerRect = mapRef.current.getBoundingClientRect()
      const imageRect = imageRef.current.getBoundingClientRect()

      setContainerSize({ width: containerRect.width, height: containerRect.height })
      setImageSize({ width: imageRect.width, height: imageRect.height })
      }
    }

    updateSize()
    window.addEventListener("resize", updateSize)
    return () => window.removeEventListener("resize", updateSize)
  }, [])

  const getStatusColor = (status: Rake["status"]) => {
    switch (status) {
      case "on-time":
        return "rgb(34, 197, 94)"
      case "delayed":
        return "rgb(239, 68, 68)"
      case "loading":
        return "rgb(251, 191, 36)"
      default:
        return "rgb(59, 130, 246)"
    }
  }

  const paddingX = (containerSize.width - imageSize.width) / 2
  const paddingY = (containerSize.height - imageSize.height) / 2

  return (
    <>
      <div ref={mapRef} className="relative w-full h-[300px] sm:h-[400px] lg:h-[500px] bg-muted/20 rounded-lg border border-border overflow-hidden">
        {/* Simplified India map outline */}
        <img ref={imageRef} src="/in-07.svg" className="w-full h-full object-contain" alt="Indian Map" />

          {/* Route lines */}
         <svg className="absolute w-full h-full">
            <line x1="300" y1="250" x2="450" y2="150" stroke="rgb(59, 130, 246)" strokeWidth="1" opacity="0.2" />
            <line x1="280" y1="280" x2="380" y2="380" stroke="rgb(59, 130, 246)" strokeWidth="1" opacity="0.2" />
            <line x1="320" y1="300" x2="480" y2="320" stroke="rgb(59, 130, 246)" strokeWidth="1" opacity="0.2" /> */
          </svg>

            
            {/* Rake markers */}
            { imageSize.width>0 &&   rakes.map((rake) => {
  if (!imageRef.current) return null;

  const img = imageRef.current;
  const naturalWidth = img.naturalWidth;
  const naturalHeight = img.naturalHeight;
  const { width, height } = img.getBoundingClientRect();

  // Compute how the map is scaled and centered
  const scale = Math.min(width / naturalWidth, height / naturalHeight);
  const offsetX = (width - naturalWidth * scale) / 2;
  const offsetY = (height - naturalHeight * scale) / 2;

  // Convert lat/lng to natural image coordinates
  const { x, y } = convertCoorToXY(rake.lat, rake.lng, naturalWidth, naturalHeight);

  // Apply scaling and centering offsets
  const adjustedX = x * scale + offsetX;
  const adjustedY = y * scale + offsetY;

  return (
    <div
      key={rake.id}
      className="absolute cursor-pointer"
      style={{
        left: adjustedX,
        top: adjustedY,
        transform: "translate(-50%, -50%)",
      }}
      onClick={() => setSelectedRake(rake)}
    >
      <div
        className="w-4 h-4 rounded-full animate-ping absolute"
        style={{ backgroundColor: getStatusColor(rake.status), opacity: 0.3 }}
      />
      <div
        className="w-3 h-3 rounded-full relative"
        style={{ backgroundColor: getStatusColor(rake.status) }}
      />
      <span className="text-[10px] sm:text-xs absolute left-5 top-0 text-foreground whitespace-nowrap">
        {rake.id}
      </span>
    </div>
  );
})}


            
        {/* Legend */}
        <div className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 bg-card/90 backdrop-blur-sm border border-border rounded-lg p-2 sm:p-3 space-y-1 sm:space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-green-500 flex-shrink-0" />
            <span className="text-[10px] sm:text-xs text-foreground">On Time</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-red-500 flex-shrink-0" />
            <span className="text-[10px] sm:text-xs text-foreground">Delayed</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-yellow-500 flex-shrink-0" />
            <span className="text-[10px] sm:text-xs text-foreground">Loading</span>
          </div>
        </div>
      </div>

      {/* Rake Details Modal */}
      <Dialog open={!!selectedRake} onOpenChange={() => setSelectedRake(null)}>
        <DialogContent className="max-w-[90vw] sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
              <span>Rake Details: {selectedRake?.id}</span>
              <Badge
                variant={selectedRake?.status === "on-time" ? "default" : "destructive"}
                className={
                  selectedRake?.status === "on-time"
                    ? "bg-green-500"
                    : selectedRake?.status === "loading"
                      ? "bg-yellow-500"
                      : ""
                }
              >
                {selectedRake?.status.toUpperCase()}
              </Badge>
            </DialogTitle>
          </DialogHeader>
          {selectedRake && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-muted-foreground">Origin</div>
                  <div className="font-medium">{selectedRake.origin}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Destination</div>
                  <div className="font-medium">{selectedRake.destination}</div>
                </div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Cargo</div>
                <div className="font-medium">{selectedRake.cargo}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Estimated Arrival</div>
                <div className="font-medium">{selectedRake.eta}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-2">Progress</div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all"
                    style={{ width: `${selectedRake.progress}%` }}
                  />
                </div>
                <div className="text-sm text-right mt-1">{selectedRake.progress}%</div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}

