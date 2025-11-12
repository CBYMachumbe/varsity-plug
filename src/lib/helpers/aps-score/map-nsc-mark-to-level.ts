export const mapNSCMarkToLevel = (mark: number) => {
  if (mark >= 80) {
    return 7;
  } else if (mark >= 70 && mark <= 79) {
    return 6;
  } else if (mark >= 60 && mark <= 69) {
    return 5;
  } else if (mark >= 50 && mark <= 59) {
    return 4;
  } else if (mark >= 40 && mark <= 49) {
    return 3;
  } else if (mark >= 30 && mark <= 39) {
    return 2;
  } else if (mark <= 29) {
    return 1;
  }
  return 0;
};
