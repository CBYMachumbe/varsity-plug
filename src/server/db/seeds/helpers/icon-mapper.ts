/**
 * Maps career and interest labels to Lucide icon names
 * @param label - The label to map
 * @param type - The type of label: 'career' or 'interest'
 * @returns The Lucide icon name
 */
export function getLucideIcon(
  label: string,
  type: "career" | "interest",
): string {
  const lowerLabel = label.toLowerCase();

  // Career mappings
  if (type === "career") {
    if (lowerLabel.includes("architect") || lowerLabel.includes("landscape"))
      return "Building";
    if (
      lowerLabel.includes("engineer") ||
      lowerLabel.includes("technology") ||
      lowerLabel.includes("software")
    )
      return "Wrench";
    if (
      lowerLabel.includes("doctor") ||
      lowerLabel.includes("medical") ||
      lowerLabel.includes("health")
    )
      return "Stethoscope";
    if (
      lowerLabel.includes("business") ||
      lowerLabel.includes("management") ||
      lowerLabel.includes("finance")
    )
      return "Briefcase";
    if (lowerLabel.includes("teacher") || lowerLabel.includes("education"))
      return "GraduationCap";
    if (lowerLabel.includes("law") || lowerLabel.includes("legal"))
      return "Scale";
    if (lowerLabel.includes("art") || lowerLabel.includes("design"))
      return "Palette";
    if (lowerLabel.includes("science") || lowerLabel.includes("research"))
      return "FlaskConical";
    if (lowerLabel.includes("marketing") || lowerLabel.includes("sales"))
      return "TrendingUp";
    if (lowerLabel.includes("data") || lowerLabel.includes("analyst"))
      return "BarChart";
    // Default for careers
    return "Briefcase";
  }

  // Interest mappings
  if (type === "interest") {
    if (lowerLabel.includes("construction") || lowerLabel.includes("building"))
      return "Building";
    if (lowerLabel.includes("engineering") || lowerLabel.includes("technology"))
      return "Wrench";
    if (
      lowerLabel.includes("visual arts") ||
      lowerLabel.includes("art") ||
      lowerLabel.includes("design")
    )
      return "Palette";
    if (
      lowerLabel.includes("computer science") ||
      lowerLabel.includes("programming")
    )
      return "Code";
    if (
      lowerLabel.includes("science") ||
      lowerLabel.includes("chemistry") ||
      lowerLabel.includes("physics")
    )
      return "FlaskConical";
    if (lowerLabel.includes("music")) return "Music";
    if (lowerLabel.includes("mathematics") || lowerLabel.includes("math"))
      return "Calculator";
    if (
      lowerLabel.includes("business") ||
      lowerLabel.includes("entrepreneurship")
    )
      return "TrendingUp";
    if (lowerLabel.includes("health") || lowerLabel.includes("medicine"))
      return "Heart";
    if (lowerLabel.includes("sports") || lowerLabel.includes("fitness"))
      return "Dumbbell";
    if (lowerLabel.includes("environment") || lowerLabel.includes("nature"))
      return "Leaf";
    if (lowerLabel.includes("social") || lowerLabel.includes("community"))
      return "Users";
    if (lowerLabel.includes("writing") || lowerLabel.includes("literature"))
      return "Book";
    if (lowerLabel.includes("history")) return "Clock";
    if (lowerLabel.includes("psychology") || lowerLabel.includes("mind"))
      return "Brain";
    // Default for interests
    return "Star";
  }

  return "Star"; // Fallback
}
