export const storeScore = (score: number) => {
  localStorage.setItem("score", JSON.stringify(score));
};

export const storeSubjects = (
  subjects: { id: string; name: string; mark: number }[],
) => {
  localStorage.setItem("subjects", JSON.stringify(subjects));
};

export const clearScore = () => {
  localStorage.removeItem("score");
};

export const getStoredScore = (): number | null => {
  if (typeof window === "undefined") return null;
  const score = localStorage.getItem("score");
  return score ? JSON.parse(score) : null;
};

export const getStoredSubjects = ():
  | { id: string; name: string; mark: number }[]
  | null => {
  if (typeof window === "undefined") return null;
  const subjects = localStorage.getItem("subjects");
  return subjects ? JSON.parse(subjects) : null;
};

export const clearStoredSubject = () => {
  localStorage.removeItem("subjects");
};
