// function getTwoRandomIndices(length) {
//     const indices = Array.from({ length }, (_, i) => i);
//     for (let i = indices.length - 1; i > 0; i--) {
//       const j = Math.floor(Math.random() * (i + 1));
//       [indices[i], indices[j]] = [indices[j], indices[i]]; // Shuffle array
//     }
//     return indices.slice(0, 2); // Pick the first two shuffled indices
//   }
  
export const pickupActionedTableRows = Array.from({ length: 5 }, (_, index) => {
    // const enabledIndices = getTwoRandomIndices(5); // Get 2 random indices from 5 actions
  
    return {
      
      runner_name: ["Akash","Vipin","Chandra","Divit"][index % 4],
      target: "Set Target",  //"Present" | "Absent" | "Half Day";
      achievement: 20,
      daily_achievement: 1,
      achievement_percentage: 0,
      rank: 1,
      incentive_earned: "₹2000",
      
    //   store_code: `T${160 + index}`, // Unique store code
    //   store_name: `Store ${String.fromCharCode(65 + (index % 26))}`, // Store A-Z looping
    //   fo_name: `User ${index + 1}`,
    //   subscription: `SUB-${String(16000 + index).padStart(5, "0")}`, // Unique subscription
    //   store_status: index % 2 === 0 ? "Live" : "Terminated", // Alternating statuses
    //   renews: index % 3 === 0 ? "Annually" : "Monthly", // Alternating renewal terms
    //   billing_amc: Math.floor(Math.random() * 50000) + 10000, // Random billing between 10k-60k
    //   City: ["Noida", "Delhi", "Mumbai", "Bangalore"][index % 4], // Cycling through cities
    //   customers: Math.floor(Math.random() * 50000), // Random customer count
    //   action: [
    //     { name: "Suspend", enable: enabledIndices.includes(0), color: "#FF0000" },
    //     { name: "Terminate", enable: enabledIndices.includes(1), color: "#03C73A" },
    //     { name: "Resell", enable: enabledIndices.includes(2), color: "#FF0000" },
    //     { name: "Revive", enable: enabledIndices.includes(3), color: "#FF0000" },
    //     { name: "Make it Live", enable: enabledIndices.includes(4), color: "#03C73A" }
    //   ]
    };
    
  });
  