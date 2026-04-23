"use client";

import { useState } from "react";
import { MapPin, Search, Building2, Train, Sun, Trees } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface CityStepProps {
  dbCities:
    | {
        id: string;
        name: string;
        provinceId: string;
        province: {
          id: string;
          name: string;
        };
      }[]
    | undefined;
  selectedCities: string[];
  onUpdate: (cities: string[]) => void;
  onNext: () => void;
  onBack: () => void;
}

interface CityIconsProps {
  index: number;
  isSelected: boolean;
}

const CityIcon = ({ index, isSelected }: CityIconsProps) => {
  const icons = [Building2, Train, Sun, Trees];
  const Icon = icons[index % icons.length] as React.ElementType;
  return (
    <Icon
      index={index}
      className={cn(
        "h-5 w-5 transition-colors",
        isSelected ? "text-primary" : "text-muted-foreground",
      )}
    />
  );
};

export function CityStep({
  dbCities,
  selectedCities,
  onUpdate,
  onNext,
  onBack,
}: CityStepProps) {
  const [cities, setCities] = useState<string[]>(selectedCities);
  const [search, setSearch] = useState("");

  const filteredCities =
    dbCities?.filter((city) =>
      city.name.toLowerCase().includes(search.toLowerCase()),
    ) ?? [];

  const toggleCity = (id: string) => {
    setCities((prev) => {
      const updated = prev.includes(id)
        ? prev.filter((c) => c !== id)
        : [...prev, id];
      return updated;
    });
  };

  const handleOnNext = () => {
    if (cities.length > 0) {
      onUpdate(cities);
      onNext();
    }
  };

  return (
    <div className="flex flex-col">
      <div className="mb-6 text-center">
        <h2 className="text-balance text-2xl font-bold tracking-tight text-foreground md:text-3xl">
          Where would you like to study?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">
          Select one or more cities. Not sure yet? Pick a few that sound good!
        </p>
      </div>

      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          className="rounded-xl pl-10"
          placeholder="Search cities..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {cities.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-2">
          {cities.map((cityId) => {
            const city = dbCities?.find((c) => c.id === cityId);
            if (!city) return null;
            return (
              <button
                key={city.id}
                onClick={() => toggleCity(city.id)}
                className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/80"
              >
                <MapPin className="h-3 w-3" />
                {city.name}
                <svg
                  className="h-3 w-3"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            );
          })}
        </div>
      )}

      <div className="grid max-h-[400px] min-h-[200px] grid-cols-1 gap-3 overflow-y-auto md:max-h-[450px] md:grid-cols-2">
        {filteredCities.map((city, index) => {
          const isSelected = cities.includes(city.id);
          return (
            <button
              key={city.id}
              onClick={() => toggleCity(city.id)}
              className={cn(
                "flex items-center gap-3 rounded-xl border-2 p-4 text-left transition-all duration-200",
                "hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                isSelected
                  ? "border-primary bg-primary/5 shadow-sm"
                  : "border-border bg-card hover:border-primary/40",
              )}
              aria-pressed={isSelected}
            >
              <div
                className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors",
                  isSelected ? "bg-primary/10" : "bg-muted",
                )}
              >
                <CityIcon index={index} isSelected={isSelected} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-foreground">
                    {city.name}
                  </p>
                  <span className="text-xs text-muted-foreground">
                    {city.province.name}
                  </span>
                </div>
                {/* <p className="mt-0.5 text-xs text-muted-foreground">{`tags`}</p> */}
              </div>
              {isSelected && (
                <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary">
                  <svg
                    className="h-3 w-3 text-primary-foreground"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {filteredCities.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-12">
          <MapPin className="mb-2 h-8 w-8 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            No cities match your search
          </p>
        </div>
      )}

      <div className="mt-6 flex gap-3">
        <Button
          variant="outline"
          onClick={onBack}
          className="flex-1 rounded-xl"
        >
          Back
        </Button>
        <Button
          onClick={handleOnNext}
          disabled={cities.length === 0}
          className="flex-1 rounded-xl font-semibold"
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
