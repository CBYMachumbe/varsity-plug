"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { api } from "@/trpc/react";

const PreferencesPage = () => {
  const [editingSection, setEditingSection] = useState<string | null>(null);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [selectedCareer, setSelectedCareer] = useState<string | null>(null);
  const [customCareer, setCustomCareer] = useState("");
  const [selectedCities, setSelectedCities] = useState<string[]>([]);

  const utils = api.useContext();
  const { data: preferences, isLoading: isPrefsLoading } =
    api.userPreferences.getPreferences.useQuery();
  const updatePreferences = api.userPreferences.updatePreferences.useMutation({
    async onSuccess() {
      await utils.userPreferences.getPreferences.invalidate();
      setEditingSection(null);
    },
  });

  const { data: allInterests } = api.interests.getAllInterests.useQuery();
  const { data: allCareers } = api.careers.getAllCareers.useQuery();
  const { data: allCities } = api.cities.getAllCities.useQuery();

  const interestLabels = useMemo(() => {
    return allInterests?.interests.reduce(
      (acc, interest) => {
        acc[interest.interestId] = interest.label;
        return acc;
      },
      {} as Record<string, string>,
    );
  }, [allInterests]);

  const careerLabels = useMemo(() => {
    return allCareers?.careers.reduce(
      (acc, career) => {
        acc[career.careerId] = career.label;
        return acc;
      },
      {} as Record<string, string>,
    );
  }, [allCareers]);

  const cityLabels = useMemo(() => {
    return allCities?.reduce(
      (acc, city) => {
        acc[city.id] = city.name;
        return acc;
      },
      {} as Record<string, string>,
    );
  }, [allCities]);

  const startEditing = (section: string) => {
    setEditingSection(section);
    if (preferences) {
      if (section === "interests") {
        setSelectedInterests(preferences.interests);
      } else if (section === "career") {
        setSelectedCareer(preferences.career);
        setCustomCareer(preferences.customCareer ?? "");
      } else if (section === "cities") {
        setSelectedCities(preferences.cities);
      }
    }
  };

  const cancelEditing = () => {
    setEditingSection(null);
    setSelectedInterests([]);
    setSelectedCareer(null);
    setCustomCareer("");
    setSelectedCities([]);
  };

  const saveInterests = async () => {
    if (!preferences) return;
    await updatePreferences.mutateAsync({
      interests: selectedInterests,
      career: preferences.career,
      customCareer: preferences.customCareer,
      cities: preferences.cities,
    });
  };

  const saveCareer = async () => {
    if (!preferences) return;
    await updatePreferences.mutateAsync({
      interests: preferences.interests,
      career: selectedCareer,
      customCareer: customCareer,
      cities: preferences.cities,
    });
  };

  const saveCities = async () => {
    if (!preferences) return;
    await updatePreferences.mutateAsync({
      interests: preferences.interests,
      career: preferences.career,
      customCareer: preferences.customCareer,
      cities: selectedCities,
    });
  };

  const toggleInterest = (interestId: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interestId)
        ? prev.filter((id) => id !== interestId)
        : [...prev, interestId],
    );
  };

  const toggleCity = (cityId: string) => {
    setSelectedCities((prev) =>
      prev.includes(cityId)
        ? prev.filter((id) => id !== cityId)
        : [...prev, cityId],
    );
  };

  return (
    <div className="container mx-auto max-w-3xl px-4 py-10">
      <header className="mb-8 flex flex-col gap-4">
        <h1 className="text-2xl font-bold">Preferences</h1>
        <p className="text-sm text-muted-foreground">
          Review and adjust your saved preferences.
        </p>
      </header>

      {isPrefsLoading ? (
        <div>Loading preferences…</div>
      ) : preferences ? (
        <div className="space-y-6">
          {/* Interests Section */}
          <section className="rounded-xl border border-border bg-card p-6">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold">Interests</h2>
                <p className="text-xs text-muted-foreground">
                  What topics you want to see most.
                </p>
              </div>
              {editingSection !== "interests" && (
                <Button
                  onClick={() => startEditing("interests")}
                  size="sm"
                  variant="outline"
                >
                  Edit
                </Button>
              )}
            </div>

            {editingSection === "interests" ? (
              <div className="space-y-4">
                <div className="grid max-h-60 grid-cols-2 gap-3 overflow-y-auto">
                  {allInterests?.interests.map((interest) => (
                    <div
                      key={interest.interestId}
                      className="flex items-center space-x-2"
                    >
                      <Checkbox
                        id={`interest-${interest.interestId}`}
                        checked={selectedInterests.includes(
                          interest.interestId,
                        )}
                        onCheckedChange={() =>
                          toggleInterest(interest.interestId)
                        }
                      />
                      <Label
                        htmlFor={`interest-${interest.interestId}`}
                        className="text-sm"
                      >
                        {interest.label}
                      </Label>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Button onClick={saveInterests} size="sm">
                    Save
                  </Button>
                  <Button onClick={cancelEditing} variant="outline" size="sm">
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {preferences.interests.map((id) => (
                  <span
                    key={id}
                    className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                  >
                    {interestLabels?.[id] ?? id}
                  </span>
                ))}
              </div>
            )}
          </section>

          {/* Career Section */}
          <section className="rounded-xl border border-border bg-card p-6">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold">Career</h2>
                <p className="text-xs text-muted-foreground">
                  Your chosen career direction.
                </p>
              </div>
              {editingSection !== "career" && (
                <Button
                  onClick={() => startEditing("career")}
                  size="sm"
                  variant="outline"
                >
                  Edit
                </Button>
              )}
            </div>

            {editingSection === "career" ? (
              <div className="space-y-4">
                <RadioGroup
                  value={selectedCareer ?? ""}
                  onValueChange={setSelectedCareer}
                >
                  {allCareers?.careers.map((career) => (
                    <div
                      key={career.careerId}
                      className="flex items-center space-x-2"
                    >
                      <RadioGroupItem
                        value={career.careerId}
                        id={`career-${career.careerId}`}
                      />
                      <Label
                        htmlFor={`career-${career.careerId}`}
                        className="text-sm"
                      >
                        {career.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
                <div className="space-y-2">
                  <Label htmlFor="custom-career" className="text-sm">
                    Or specify your own career:
                  </Label>
                  <Input
                    id="custom-career"
                    value={customCareer}
                    onChange={(e) => {
                      setCustomCareer(e.target.value);
                      if (e.target.value) setSelectedCareer(null);
                    }}
                    placeholder="Enter your career"
                  />
                </div>
                <div className="flex gap-2">
                  <Button onClick={saveCareer} size="sm">
                    Save
                  </Button>
                  <Button onClick={cancelEditing} variant="outline" size="sm">
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <p className="text-sm">
                {preferences.career
                  ? (careerLabels?.[preferences.career] ?? preferences.career)
                  : (preferences.customCareer ?? "No career selected")}
              </p>
            )}
          </section>

          {/* Cities Section */}
          <section className="rounded-xl border border-border bg-card p-6">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold">Cities</h2>
                <p className="text-xs text-muted-foreground">
                  Preferred locations.
                </p>
              </div>
              {editingSection !== "cities" && (
                <Button
                  onClick={() => startEditing("cities")}
                  size="sm"
                  variant="outline"
                >
                  Edit
                </Button>
              )}
            </div>

            {editingSection === "cities" ? (
              <div className="space-y-4">
                <div className="grid max-h-60 grid-cols-2 gap-3 overflow-y-auto">
                  {allCities?.map((city) => (
                    <div key={city.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={`city-${city.id}`}
                        checked={selectedCities.includes(city.id)}
                        onCheckedChange={() => toggleCity(city.id)}
                      />
                      <Label htmlFor={`city-${city.id}`} className="text-sm">
                        {city.name}
                      </Label>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Button onClick={saveCities} size="sm">
                    Save
                  </Button>
                  <Button onClick={cancelEditing} variant="outline" size="sm">
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {preferences.cities.map((id) => (
                  <span
                    key={id}
                    className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                  >
                    {cityLabels?.[id] ?? id}
                  </span>
                ))}
              </div>
            )}
          </section>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <p className="text-sm text-muted-foreground">
            No preferences saved yet. Set your preferences now to get tailored
            content.
          </p>
          <Button onClick={() => startEditing("interests")}>
            Set preferences
          </Button>
        </div>
      )}
    </div>
  );
};

export default PreferencesPage;
