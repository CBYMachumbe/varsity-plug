"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { Input } from "@/app/components/ui/input";
import { Button } from "@/app/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, BookOpen, MapPin, Building, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const universities = [
  {
    id: 1,
    name: "University of Example",
    location: "Example City",
    type: "Public",
    description:
      "Discover your passion and shape your future at [University Name]. Our innovative programs in engineering, business, and the arts, taught by world-renowned faculty, will equip you for success. Enjoy a vibrant campus life with over 100 student organizations, state-of-the-art facilities, and a prime location in the heart of [City]. Our dedicated advisors and counselors will support you every step of the way, and our financial aid office offers a variety of scholarships and grants to help you achieve your goals.",
    bannerImage: "",
    icon: "",
    applicationStart: "2023-09-01",
    applicationEnd: "2024-03-31",
    courses: [
      {
        id: 1,
        name: "Bachelor of Science in Computer Science",
        faculty: "Science",
      },
      { id: 2, name: "Bachelor of Arts in Literature", faculty: "Arts" },
      { id: 3, name: "Master of Business Administration", faculty: "Business" },
      {
        id: 4,
        name: "Bachelor of Engineering in Electrical Engineering",
        faculty: "Engineering",
      },
      { id: 5, name: "Bachelor of Medicine", faculty: "Medicine" },
    ],
  },
  // ... other universities
];

export default function UniversityPage() {
  const params = useParams();
  const universityId = Number(params.id);
  const university = universities.find((u) => u.id === universityId);

  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("All");

  if (!university) {
    return (
      <div className="container mx-auto py-10 text-center">
        University not found
      </div>
    );
  }

  const filteredCourses = university.courses.filter(
    (course) =>
      course.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (filter === "All" || course.faculty === filter),
  );

  const faculties = [
    "All",
    ...new Set(university.courses.map((course) => course.faculty)),
  ];

  return (
    <div className="flex flex-col md:mx-10">
      <div className="relative h-[200px] w-full md:mt-2">
        <div className="absolute inset-0 bg-opacity-50 bg-gradient-to-t from-secondary from-10% to-primary dark:from-black dark:to-primary md:rounded-md" />
      </div>
      <div className="container mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <div className="-mt-28 mb-6 flex flex-col md:flex-row md:items-end">
          <div className="z-10 mb-4 h-full flex-shrink-0 md:mb-0 md:mr-4">
            <Avatar className="size-32 rounded-full border-4 border-white font-bold">
              <AvatarImage src={university.icon} />
              <AvatarFallback>UE</AvatarFallback>
            </Avatar>
            {/* <div className="size-32 rounded-full border-4 border-muted-foreground bg-gradient-to-r from-orange-500 to-primary" /> */}
          </div>
          <div className="text- z-10 flex-grow">
            <h1 className="text-3xl font-bold md:text-4xl">
              {university.name}
            </h1>
            <div className="mt-2 flex flex-wrap items-center text-sm">
              <span className="mb-2 mr-4 flex items-center">
                <MapPin className="mr-1 h-4 w-4" /> {university.location}
              </span>
              <span className="mb-2 mr-4 flex items-center">
                <Building className="mr-1 h-4 w-4" /> {university.type}
              </span>
              <span className="mb-2 flex items-center">
                <Calendar className="mr-1 h-4 w-4" /> Application:{" "}
                {new Date(university.applicationStart).toLocaleDateString()} -{" "}
                {new Date(university.applicationEnd).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>
        <Card className="mb-6 dark:border">
          <CardContent className="p-6">
            <p>{university.description}</p>
            <div className="mt-4">
              <Badge variant="outline" className="mr-2">
                {university.type}
              </Badge>
              <Badge variant="outline">Applications Open</Badge>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="courses" className="mt-6">
          <TabsList>
            <TabsTrigger value="courses">Courses</TabsTrigger>
            <TabsTrigger value="admissions">Admissions</TabsTrigger>
            <TabsTrigger value="facilities">Facilities</TabsTrigger>
          </TabsList>
          <TabsContent value="courses">
            <Card className="dark:border">
              <CardHeader>
                <CardTitle>Courses Offered</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-6 flex flex-col items-center justify-between space-y-4 md:flex-row md:space-x-4 md:space-y-0">
                  <div className="relative w-full md:w-1/2">
                    <Search className="absolute left-2 top-1/2 -translate-y-1/2 transform text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="Search courses..."
                      className="pl-10"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {faculties.map((faculty) => (
                      <Button
                        key={faculty}
                        variant={filter === faculty ? "default" : "outline"}
                        onClick={() => setFilter(faculty)}
                        size="sm"
                      >
                        {faculty}
                      </Button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {filteredCourses.map((course) => (
                    <Card className="border" key={course.id}>
                      <CardContent className="p-4">
                        <h3 className="flex items-center font-semibold">
                          <BookOpen className="mr-2" />
                          {course.name}
                        </h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {course.faculty}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                {filteredCourses.length === 0 && (
                  <p className="mt-4 text-center text-muted-foreground">
                    No courses found matching your criteria.
                  </p>
                )}
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="admissions">
            <Card>
              <CardHeader>
                <CardTitle>Admissions Information</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Admissions information for {university.name} will be available
                  soon.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="facilities">
            <Card>
              <CardHeader>
                <CardTitle>Campus Facilities</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Information about campus facilities at {university.name} will
                  be available soon.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
