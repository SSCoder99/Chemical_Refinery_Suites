// import moment from "moment";

// export const convertToMomentFormat = (date: any, addTime?: any): any => {
//   const momentDate = moment(date);
//   const convertedToDateMoment = momentDate.utc().format("YYYY-MM-DDTHH:mm:ss.SSS[Z]");
//   return convertedToDateMoment;
// };

import moment from "moment";

export const convertToMomentFormat = (
  date: any,
  addHours?: number,
  addMins?: number
): any => {
  let momentDate = moment(date);
  // console.log(addHours, date);
  if (addHours) {
    momentDate = momentDate.add(addHours, "hours");
  }
  if (addMins) {
    momentDate = momentDate.add(addMins, "minutes");
  }
  const convertedToDateMoment = momentDate
    .utc()
    .format("YYYY-MM-DDTHH:mm:ss.SSS[Z]");
  return convertedToDateMoment;
};
