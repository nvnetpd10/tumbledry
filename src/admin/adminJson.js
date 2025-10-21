export const rolesData = Array.from({ length: 100 }, (_, index) => ({
  role: `Sub Admin ${String.fromCharCode(65 + (index % 26))}`,
  user_name: `User ${index + 1}`,
  created_date: "20-April",
  action: ""
}));
