
  
export const packageSoldTableRows = Array.from({ length: 5 }, (_, index) => {
  
  
    return {
      
      runner_name: ["Akash","Vipin","Chandra","Divit"][index % 4],
      target: "Set Target",  //"Present" | "Absent" | "Half Day";
      achievement: 20,
      daily_achievement: 1,
      achievement_percentage: 0,
      rank: 1,
      incentive_earned: "₹2000",
      
    };
    
  });
  