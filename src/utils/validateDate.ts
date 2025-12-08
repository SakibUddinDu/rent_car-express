export const validateDate=(rentStartDate:string,rentEndDate:string)=>{
    const start = new Date(rentStartDate);
    const end = new Date(rentEndDate);

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      throw new Error("Invalid date format");
    }

    if (end <= start) {
      throw new Error("End date must be after start date");
    }
}