// function getTwoRandomIndices(length) {
//     const indices = Array.from({ length }, (_, i) => i);
//     for (let i = indices.length - 1; i > 0; i--) {
//       const j = Math.floor(Math.random() * (i + 1));
//       [indices[i], indices[j]] = [indices[j], indices[i]]; // Shuffle array
//     }
//     return indices.slice(0, 2); // Pick the first two shuffled indices
//   }

import { id } from "date-fns/locale";

  
  export const runnerListTableRows = Array.from({ length: 5 }, (_, index) => {
    // const enabledIndices = getTwoRandomIndices(5); // Get 2 random indices from 5 actions
  
    return {
      id: index,
      name: ["Akash","Vipin","Chandra","Divit"][index % 4],
      todays_attendence: ["Present", "Absent", "Half Day"][index % 3],
      pickups_actioned: 30,
      dropoffs_actioned: 25,
      packages_sold: 15,
      package_value: 1000,
      action: [
            { icon: "map", action:"handleMap" },
            { icon: "attendance", action: "handleAttendance"}
          
        ]
    };
    
});

   
   