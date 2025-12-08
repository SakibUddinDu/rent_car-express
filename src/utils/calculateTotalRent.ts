export const calculateTotalDays = (rentStartDate: string,rentEndDate: string): number => {
  const start = new Date(rentStartDate);
  const end = new Date(rentEndDate);
    const timeDiff = end.getTime() - start.getTime();
    const dayDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
    return dayDiff;
};


