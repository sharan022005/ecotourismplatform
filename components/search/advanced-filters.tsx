"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { X, Filter, Leaf, MapPin, Star } from "lucide-react"

interface FilterState {
  categories: string[]
  districts: string[]
  priceRange: [number, number]
  ecoRating: [number]
  userRating: [number]
  accessibility: string[]
  groupSize: string
}

interface AdvancedFiltersProps {
  isOpen: boolean
  onClose: () => void
  filters: FilterState
  onFiltersChange: (filters: FilterState) => void
  onApplyFilters: () => void
  onClearFilters: () => void
}

export function AdvancedFilters({
  isOpen,
  onClose,
  filters,
  onFiltersChange,
  onApplyFilters,
  onClearFilters,
}: AdvancedFiltersProps) {
  const categories = [
    { id: "ECO", label: "Eco Tourism", icon: Leaf },
    { id: "CULTURAL", label: "Cultural Heritage", icon: MapPin },
    { id: "ADVENTURE", label: "Adventure", icon: Star },
    { id: "RELIGIOUS", label: "Religious", icon: MapPin },
    { id: "HISTORICAL", label: "Historical", icon: MapPin },
  ]

  const districts = [
    "Ranchi",
    "Dhanbad",
    "Jamshedpur",
    "Bokaro",
    "Deoghar",
    "Hazaribagh",
    "Giridih",
    "Ramgarh",
    "Medininagar",
    "Chaibasa",
  ]

  const accessibilityOptions = [
    "Wheelchair Accessible",
    "Audio Guides Available",
    "Sign Language Support",
    "Easy Walking Paths",
    "Parking Available",
  ]

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Advanced Filters
          </CardTitle>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Categories */}
          <div>
            <Label className="text-base font-semibold mb-3 block">Categories</Label>
            <div className="grid grid-cols-2 gap-3">
              {categories.map((category) => (
                <div key={category.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={category.id}
                    checked={filters.categories.includes(category.id)}
                    onCheckedChange={(checked) => {
                      const newCategories = checked
                        ? [...filters.categories, category.id]
                        : filters.categories.filter((c) => c !== category.id)
                      onFiltersChange({ ...filters, categories: newCategories })
                    }}
                  />
                  <Label htmlFor={category.id} className="flex items-center gap-2 cursor-pointer">
                    <category.icon className="w-4 h-4" />
                    {category.label}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Districts */}
          <div>
            <Label className="text-base font-semibold mb-3 block">Districts</Label>
            <div className="grid grid-cols-2 gap-2">
              {districts.map((district) => (
                <div key={district} className="flex items-center space-x-2">
                  <Checkbox
                    id={district}
                    checked={filters.districts.includes(district)}
                    onCheckedChange={(checked) => {
                      const newDistricts = checked
                        ? [...filters.districts, district]
                        : filters.districts.filter((d) => d !== district)
                      onFiltersChange({ ...filters, districts: newDistricts })
                    }}
                  />
                  <Label htmlFor={district} className="cursor-pointer text-sm">
                    {district}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <Label className="text-base font-semibold mb-3 block">
              Entry Fee Range: ₹{filters.priceRange[0]} - ₹{filters.priceRange[1]}
            </Label>
            <Slider
              value={filters.priceRange}
              onValueChange={(value) => onFiltersChange({ ...filters, priceRange: value as [number, number] })}
              max={500}
              min={0}
              step={10}
              className="w-full"
            />
          </div>

          {/* Eco Rating */}
          <div>
            <Label className="text-base font-semibold mb-3 block">Minimum Eco Rating: {filters.ecoRating[0]}%</Label>
            <Slider
              value={filters.ecoRating}
              onValueChange={(value) => onFiltersChange({ ...filters, ecoRating: value as [number] })}
              max={100}
              min={0}
              step={5}
              className="w-full"
            />
          </div>

          {/* User Rating */}
          <div>
            <Label className="text-base font-semibold mb-3 block">
              Minimum User Rating: {filters.userRating[0]} stars
            </Label>
            <Slider
              value={filters.userRating}
              onValueChange={(value) => onFiltersChange({ ...filters, userRating: value as [number] })}
              max={5}
              min={0}
              step={0.1}
              className="w-full"
            />
          </div>

          {/* Group Size */}
          <div>
            <Label className="text-base font-semibold mb-3 block">Group Size</Label>
            <Select
              value={filters.groupSize}
              onValueChange={(value) => onFiltersChange({ ...filters, groupSize: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select group size" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="solo">Solo (1 person)</SelectItem>
                <SelectItem value="couple">Couple (2 people)</SelectItem>
                <SelectItem value="small">Small Group (3-6 people)</SelectItem>
                <SelectItem value="large">Large Group (7+ people)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Accessibility */}
          <div>
            <Label className="text-base font-semibold mb-3 block">Accessibility Features</Label>
            <div className="space-y-2">
              {accessibilityOptions.map((option) => (
                <div key={option} className="flex items-center space-x-2">
                  <Checkbox
                    id={option}
                    checked={filters.accessibility.includes(option)}
                    onCheckedChange={(checked) => {
                      const newAccessibility = checked
                        ? [...filters.accessibility, option]
                        : filters.accessibility.filter((a) => a !== option)
                      onFiltersChange({ ...filters, accessibility: newAccessibility })
                    }}
                  />
                  <Label htmlFor={option} className="cursor-pointer text-sm">
                    {option}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t">
            <Button onClick={onClearFilters} variant="outline" className="flex-1 bg-transparent">
              Clear All
            </Button>
            <Button onClick={onApplyFilters} className="flex-1">
              Apply Filters
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
